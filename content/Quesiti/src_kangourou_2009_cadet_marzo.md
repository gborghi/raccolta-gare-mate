---
title: Kangourou 2009 - Cadet (gara 19 marzo)
tipo: gara
competition: Kangourou 2009 - Cadet (gara 19 marzo)
family: kangourou
year: '2009'
level: kangourou
description: >-
  Kangourou 2009 - Cadet (gara 19 marzo): 30 quesiti (kangourou, Italia).
  Argomenti principali: Aritmetica / Teoria dei Numeri, Geometria piana,
  Combinatoria.
---
<div class="atom-reader" data-gara="Quesiti/src_kangourou_2009_cadet_marzo"></div>



<span class="atom-split" id="q01" data-atom="q01" data-title="Quesito 1" data-tags="topic_aritmetica,topic_logica,skill_modellizzazione,skill_lettura_attenta,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Rapporto tra numero di gatti e di cani*

> In una stanza ci sono cani e gatti. Il numero delle zampe di gatto è
> il doppio del numero dei nasi di cane. Allora il numero dei gatti è
> A) il doppio del numero dei cani.
> B) uguale al numero dei cani.
> C) metà del numero di cani.
> D) 1/4 del numero dei cani.
> E) 1/6 del numero dei cani.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_logica|Logica, giochi, strategie]]
**Abilita:** [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_lettura_attenta|Lettura attenta del testo]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Combinatoria, Logica e Probabilita]]
**Risposta:** C
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Ratio of the number of cats to the number of dogs*

> In a room, there are dogs and cats. The number of cat paws is twice the number of dog noses. So the number of cats is
> A) twice the number of dogs.
> B) equal to the number of dogs.
> C) half the number of dogs.
> D) 1/4 of the number of dogs.
> E) 1/6 of the number of dogs.


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_logica|Logic, games and strategies]]
**Abilita:** [[skill_modellizzazione|Modelling / translating the text]], [[skill_lettura_attenta|Careful reading of the text]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q02" data-atom="q02" data-title="Quesito 2" data-tags="topic_combinatoria,topic_logica,method_doppio_conteggio,skill_casework_accurato,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Con quanti compagni ha ballato la quarta ragazza*

> Ad una festa da ballo hanno partecipato 4 ragazze e 4 ragazzi. Alla
> fine i quattro ragazzi dichiarano di aver ballato con 3, 1, 2, 2 diverse
> compagne mentre tre delle ragazze dichiarano di aver ballato ciascuna con 2 diversi compagni. Con quanti compagni diversi ha ballato la
> quarta ragazza? 
> A) 1
> B) 3
> C) 0
> D) 4
> E) 2

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_doppio_conteggio|Doppio conteggio]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** E
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*With how many partners did the fourth girl dance?*

> Four girls and four boys attended a ball. In the end, the four boys state that they danced with 3, 1, 2, and 2 different partners, respectively, while three of the girls state that each of them danced with 2 different partners. With how many different partners did the fourth girl dance?
> A) 1
> B) 3
> C) 0
> D) 4
> E) 2


**Topic:** [[topic_combinatoria|Combinatorics]], [[topic_logica|Logic, games and strategies]]
**Metodo:** [[method_doppio_conteggio|Double counting]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q03" data-atom="q03" data-title="Quesito 3" data-tags="topic_geometria_piana,method_conteggio,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Perimetro dell esagono ombreggiato (stella)*

![[src_kangourou_2009_cadet_marzo__prob3.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  \coordinate (U1) at (0, 2);
  \coordinate (U2) at (-1.732, -1);
  \coordinate (U3) at (1.732, -1);
  \coordinate (D1) at (0, -2);
  \coordinate (D2) at (1.732, 1);
  \coordinate (D3) at (-1.732, 1);
  \fill[gray!40] (0,1) -- (0.866,0.5) -- (0.866,-0.5) -- (0,-1) -- (-0.866,-0.5) -- (-0.866,0.5) -- cycle;
  \draw (U1) -- (U2) -- (U3) -- cycle;
  \draw (D1) -- (D2) -- (D3) -- cycle;
  \draw (0,1) -- (0.866,0.5) -- (0.866,-0.5) -- (0,-1) -- (-0.866,-0.5) -- (-0.866,0.5) -- cycle;
  \draw (0,1) -- (0,-1);
  \draw (0.866,0.5) -- (-0.866,-0.5);
  \draw (0.866,-0.5) -- (-0.866,0.5);
\end{tikzpicture}
\end{document}
```

> La stella rappresentata in figura è formata da 12
> triangoli equilateri identici. Il perimetro della stella è
> di 36 cm. Quanti centimetri misura il perimetro dell’esagono ombreggiato? 
> A) 6
> B) 12
> C) 18
> D) 24
> E) 30

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]
**Risposta:** C
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Perimeter of the shaded hexagon (star)*

![[src_kangourou_2009_cadet_marzo__prob3.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  \coordinate (U1) at (0, 2);
  \coordinate (U2) at (-1.732, -1);
  \coordinate (U3) at (1.732, -1);
  \coordinate (D1) at (0, -2);
  \coordinate (D2) at (1.732, 1);
  \coordinate (D3) at (-1.732, 1);
  \fill[gray!40] (0,1) -- (0.866,0.5) -- (0.866,-0.5) -- (0,-1) -- (-0.866,-0.5) -- (-0.866,0.5) -- cycle;
  \draw (U1) -- (U2) -- (U3) -- cycle;
  \draw (D1) -- (D2) -- (D3) -- cycle;
  \draw (0,1) -- (0.866,0.5) -- (0.866,-0.5) -- (0,-1) -- (-0.866,-0.5) -- (-0.866,0.5) -- cycle;
  \draw (0,1) -- (0,-1);
  \draw (0.866,0.5) -- (-0.866,-0.5);
  \draw (0.866,-0.5) -- (-0.866,0.5);
\end{tikzpicture}
\end{document}
```

> The star shown in the figure is made up of 12
> Identical equilateral triangles. The perimeter of the star is 36 cm. How many centimeters is the perimeter of the shaded hexagon?
> A) 6
> B) 12
> C) 18
> D) 24
> E) 30


**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_conteggio|Combinatorial counting]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q04" data-atom="q04" data-title="Quesito 4" data-tags="topic_aritmetica,method_conteggio,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Quante lettere da consegnare (numeri dispari)*

> Le case presenti in via Lunga sono numerate a partire da 1, senza
> saltare numeri. Enrico deve consegnare delle lettere in alcune case:
> precisamente deve consegnare una lettera in ciascuna casa che abbia
> un numero civico dispari, iniziando dalla casa numero 15 e finendo con
> la casa numero 53. Quante lettere deve consegnare in tutto?
> A) 19
> B) 20
> C) 27
> D) 38
> E) 53

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** B
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*How many letters to deliver (odd numbers)*

> The houses on Via Lunga are numbered starting from 1, with no numbers skipped. Enrico has to deliver letters to some houses: specifically, he has to deliver one letter to each house with an odd house number, starting with house number 15 and ending with house number 53. How many letters does he have to deliver in total?
> A) 19
> B) 20
> C) 27
> D) 38
> E) 53


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_conteggio|Combinatorial counting]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q05" data-atom="q05" data-title="Quesito 5" data-tags="topic_geometria_piana,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Area del quadratino nero (suddivisioni)*

![[src_kangourou_2009_cadet_marzo__prob5.png]]

> In figura è rappresentato un quadrato suddiviso in
> quadrati via via più piccoli. Se il quadrato più grande
> ha area 1, quanto vale l’area del quadratino nero?
> A) 1/100
> B) 1/300
> C) 1/600
> D) 1/900
> E) 1/1000

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]
**Risposta:** D
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Area of the small black square (subdivisions)*

![[src_kangourou_2009_cadet_marzo__prob5.png]]

> In the figure, a square divided into is shown
> Squares that get progressively smaller. If the largest square has an area of 1, what is the area of the small black square?
> A) 1/100
> B) 1/300
> C) 1/600
> D) 1/900
> E) 1/1000

**Topic:** [[topic_geometria_piana|Plane geometry]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q06" data-atom="q06" data-title="Quesito 6" data-tags="topic_aritmetica,method_fattorizzazione,method_casework,skill_manipolazione_algebrica,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Somma di quattro interi distinti con prodotto 100*

> Il prodotto di quattro diversi interi positivi è 100. Qual è la loro
> somma?
> A) 10
> B) 12
> C) 15
> D) 18
> E) 20
> Testi_09.qxp  15-04-2009  20:26  Pagina 16
> 
> Pag. 
> Pag. 17
> 17
> Kang 2009
> Kang 2009

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_casework_accurato|Casework accurato]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** D
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Sum of four distinct integers with product 100*

> The product of four distinct positive integers is 100. What is their sum?
> A) 10
> B) 12
> C) 15
> D) 18
> E) 20
> Testi_09.qxp 15-04-2009 20:26 Page 16
>
> Pag. Pag. 17 17 Kang 2009 Kang 2009


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]], [[method_casework|Case analysis]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q07" data-atom="q07" data-title="Quesito 7" data-tags="topic_aritmetica,skill_modellizzazione,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Quanti bambini con 9 adulti in ascensore*

> Un ascensore può trasportare fino a 12 adulti oppure fino a 20
> bambini. Quanti bambini possono salire al massimo insieme a 9 adulti?
> A) 3
> B) 4
> C) 5
> D) 6
> E) 8

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Abilita:** [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** C
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*How many children with 9 adults in the elevator?*

> An elevator can carry up to 12 adults or up to 20 children. At most, how many children can board together with 9 adults?
> A) 3
> B) 4
> C) 5
> D) 6
> E) 8


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Abilita:** [[skill_modellizzazione|Modelling / translating the text]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q08" data-atom="q08" data-title="Quesito 8" data-tags="topic_logica,topic_combinatoria,method_grafi,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Quali intrecci non con un unico spezzone (parita)*

![[src_kangourou_2009_cadet_marzo__prob8.png]]

> La figura mostra cinque intrecci
> di corde. Quali di essi non possono
> essere realizzati con un unico spezzone di corda?
> A) Tutti
> B) Nessuno
> C) Tutti tranne II
> D) Solo III, IV e V       
> E) Solo I, III e V

**Topic:** [[topic_logica|Logica, giochi, strategie]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_grafi|Teoria dei grafi]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** E
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*What interweavings not with a single segment (parita)*

![[src_kangourou_2009_cadet_marzo__prob8.png]]

> The figure shows five interlacings.
> Of strings. Which of them cannot be made with a single piece of string?
> A) All
> B) None
> C) All except II
> D) III, IV, and V only
> E) Only I, III, and V

**Topic:** [[topic_logica|Logic, games and strategies]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_grafi|Graph theory]]
**Abilita:** [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q09" data-atom="q09" data-title="Quesito 9" data-tags="topic_geometria_solida,topic_aritmetica,skill_manipolazione_algebrica,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Litri nel recipiente con dimensioni dimezzate*

> Un recipiente a forma di parallelepipedo rettangolo ha dimensioni
> tali che, riempito fino all’orlo, contiene un litro d’acqua. Ognuna delle
> sue tre dimensioni viene dimezzata, creando un nuovo recipiente della
> stessa forma. Se anche questo recipiente viene riempito fino all’orlo,
> quanti litri d’acqua contiene? 
> A) 0,0625
> B) 0,125
> C) 0,25
> D) 0,5  
> E) Un numero diverso dai precedenti

**Topic:** [[topic_geometria_solida|Geometria solida]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]], [[Aritmetica e Teoria dei Numeri]]
**Risposta:** B
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Liters in the container with halved dimensions*

> A rectangular parallelepiped-shaped container has dimensions such that, when filled to the brim, it holds one liter of water. Each of its three dimensions is halved, creating a new container of the same shape. If this container too is filled to the brim, how many liters of water does it hold?
> A) 0,0625
> B) 0,125
> C) 0,25
> D) 0,5  
> E) A number different from the preceding ones


**Topic:** [[topic_geometria_solida|Solid geometry]], [[topic_aritmetica|Arithmetic / Number theory]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q10" data-atom="q10" data-title="Quesito 10" data-tags="topic_geometria_piana,method_simmetria,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Misura angolo QPR (triangoli isosceli)*

![[src_kangourou_2009_cadet_marzo__prob10.png]]

> I punti Q, R e S rappresentati in figura
> sono allineati, l’angolo QPS misura 12 gradi e
> i segmenti PQ, PS e RS hanno la stessa lunghezza. Quanti gradi misura l’angolo QPR?
> A) 60
> B) 54
> C) 42
> D) 84
> E) 36
> I quesiti dal N. 11 al N. 20 valgono 4 punti ciascuno

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]
**Risposta:** B
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Measure angle QPR (isosceles triangles)*

![[src_kangourou_2009_cadet_marzo__prob10.png]]

> The points Q, R, and S shown in the figure
> They are aligned, angle QPS measures 12 degrees, and segments PQ, PS, and RS are of equal length. How many degrees does angle QPR measure?
> A) 60
> B) 54
> C) 42
> D) 84
> E) 36
> Questions 11 to 20 are each worth 4 points.


**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_simmetria|Using symmetry]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q11" data-atom="q11" data-title="Quesito 11" data-tags="topic_aritmetica,method_casework,skill_casework_accurato,skill_stima"></span>

<div class="qlang-switch" data-default="it"></div>


*Quanti N con quadrato e cubo con stesso numero cifre*

> Quanti numeri interi positivi N hanno la seguente proprietà: "il
> numero di cifre della rappresentazione decimale del quadrato di N è
> uguale al numero di cifre della rappresentazione decimale del cubo di N"?
> A) 2
> B) 3
> C) 4
> D) 9
> E) Infiniti

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_stima|Stima e approssimazione]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** B
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*How many Ns with square and cube having the same number of digits*

> How many positive integers N have the following property: "the number of digits in the decimal representation of N squared is equal to the number of digits in the decimal representation of N cubed"?
> A) 2
> B) 3
> C) 4
> D) 9
> E) Infiniti


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_stima|Estimation and approximation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q12" data-atom="q12" data-title="Quesito 12" data-tags="topic_combinatoria,topic_geometria_piana,method_estremalita,skill_casework_accurato,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Minimo punti da rimuovere per nessuna terna allineata*

![[src_kangourou_2009_cadet_marzo__prob12.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  \foreach \x in {0,1,2}
    \foreach \y in {0,1,2}
      \fill (\x,\y) circle (3pt);
\end{tikzpicture}
\end{document}
```

> Qual è il più piccolo numero di punti che basta rimuovere dalla figura perché tra i punti che restano non ce ne
> siano tre allineati?
> A) 1 
> B) 2
> C) 3
> D) 4
> E) 7

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_estremalita|Principio di estremalita]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Geometria]]
**Risposta:** C
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Minimum number of points to remove for no aligned triplet*

![[src_kangourou_2009_cadet_marzo__prob12.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  \foreach \x in {0,1,2}
    \foreach \y in {0,1,2}
      \fill (\x,\y) circle (3pt);
\end{tikzpicture}
\end{document}
```

> What is the smallest number of points that need to be removed from the figure for there to be no three points among the remaining points that are collinear?
> A) 1 
> B) 2
> C) 3
> D) 4
> E) 7


**Topic:** [[topic_combinatoria|Combinatorics]], [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_estremalita|Extremal principle]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Geometria|Geometry]]



<span class="atom-split" id="q13" data-atom="q13" data-title="Quesito 13" data-tags="topic_geometria_piana,method_casework,skill_casework_accurato,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Angolo piu piccolo nel triangolo acutangolo*

> Nicola ha misurato i sei angoli di due triangoli, uno acutangolo, l’altro ottusangolo. Ricorda le misure di quattro di questi angoli: 120°,
> 80°, 55° e 10°. Quanti gradi misura l’angolo più piccolo nel triangolo
> acutangolo?
> A) 45
> B) 55
> C) 5
> D) 10
> E) I dati sono insufficienti per rispondere.
> I
> II
> III
> IV
> V
> S
> P
> R
> Q
> 12°
> Testi_09.qxp  15-04-2009  20:26  Pagina 17
> 
> Pag. 
> Pag. 18
> 18
> Kang 2009
> Kang 2009

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]
**Risposta:** A
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*The smallest angle in an acute triangle*

> Nicola measured the six angles of two triangles, one acute-angled and the other obtuse-angled. He remembers the measures of four of these angles: 120°, 80°, 55°, and 10°. How many degrees is the smallest angle in the acute-angled triangle?
> A) 45
> B) 55
> C) 5
> D) 10
> E) The data are insufficient to respond.
> I II III IV V S P R Q 12° Testi_09.qxp 15-04-2009 20:26 Page 17
>
> Pag. Pag. 18 18 Kang 2009 Kang 2009


**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q14" data-atom="q14" data-title="Quesito 14" data-tags="topic_geometria_piana,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Area regione ombreggiata (quadrato area 1)*

![[src_kangourou_2009_cadet_marzo__prob14.png]]

> Il quadrato più grande rappresentato in figura
> ha area 1. Qual è l’area della  regione ombreggiata?
> A) 
> B) 
> C) 
> D) 
> E)

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]
**Risposta:** A
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Shaded area (square area 1)*

![[src_kangourou_2009_cadet_marzo__prob14.png]]

> The largest square shown in the figure
> ha area 1. What is the area of the shaded region?
> A) 
> B) 
> C) 
> D) 
> E)

**Topic:** [[topic_geometria_piana|Plane geometry]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q15" data-atom="q15" data-title="Quesito 15" data-tags="topic_logica,method_casework,skill_casework_accurato,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Quanti bugiardi nella fila di 25 (sinceri/bugiardi)*

> Su un’isola vivono due categorie di persone: i sinceri, che non mentono mai, e i bugiardi, che mentono sempre. Su quest’isola ci sono 25
> persone in fila. Ognuno, tranne il primo della fila, dice che la persona
> davanti a lui nella fila è un bugiardo mentre il primo dice che tutti
> quelli dietro di lui sono bugiardi. Quanti bugiardi ci sono nella fila? 
> A) 24
> B) 13
> C) 12
> D) 0
> E) Non si può stabilire

**Topic:** [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** B
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*How many liars in the line of 25 (honest/liars)?*

> On an island, there are two categories of people: the sincere, who never lie, and the liars, who always lie. On this island, 25 people are standing in a line. Everyone except the first person in the line says that the person in front of them in the line is a liar, while the first person says that everyone behind them is a liar. How many liars are there in the line?
> A) 24
> B) 13
> C) 12
> D) 0
> E) It cannot be determined


**Topic:** [[topic_logica|Logic, games and strategies]]
**Metodo:** [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q16" data-atom="q16" data-title="Quesito 16" data-tags="topic_combinatoria,topic_algebra,topic_geometria_solida,method_doppio_conteggio,skill_casework_accurato,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Somma di tutti i numeri sui vertici del solido*

![[src_kangourou_2009_cadet_marzo__prob16.png]]

> Il solido in figura ha 6 facce, tutte triangolari. Ad ogni suo vertice viene associato un
> numero in modo che la somma dei numeri associati ai tre vertici di ogni singola faccia sia la
> stessa per tutte le facce. La figura indica i
> numeri associati a due dei vertici. Quanto vale la
> somma di tutti i numeri impiegati?
> A) 9
> B) 12
> C) 17
> D) 18
> E) 24

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_algebra|Algebra]], [[topic_geometria_solida|Geometria solida]]
**Metodo:** [[method_doppio_conteggio|Doppio conteggio]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Algebra e Analisi]], [[Geometria]]
**Risposta:** C
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Sum of all the numbers on the vertices of the solid*

![[src_kangourou_2009_cadet_marzo__prob16.png]]

> The solid in the figure has 6 faces, all of which are triangular. A number is assigned to each of its vertices such that the sum of the numbers assigned to the three vertices of each individual face is the same for all faces. The figure shows the numbers assigned to two of the vertices. What is the sum of all the numbers used?
> A) 9
> B) 12
> C) 17
> D) 18
> E) 24


**Topic:** [[topic_combinatoria|Combinatorics]], [[topic_algebra|Algebra]], [[topic_geometria_solida|Solid geometry]]
**Metodo:** [[method_doppio_conteggio|Double counting]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Algebra e Analisi|Algebra and analysis]], [[Geometria|Geometry]]



<span class="atom-split" id="q17" data-atom="q17" data-title="Quesito 17" data-tags="topic_aritmetica,topic_logica,method_casework,skill_casework_accurato,skill_manipolazione_algebrica,skill_lettura_attenta"></span>

<div class="qlang-switch" data-default="it"></div>


*Quanti valori di O×T×T×O (crittoaritmo)*

> Nell’uguaglianza 
> lettere diverse
> rappresentano cifre
> diverse, mentre lettere uguali rappresentano cifre uguali. Quanti
> valori differenti può assumere il prodotto O•T•T•O?        
> A) 1
> B) 2
> C) 3
> D) 4
> E) 5

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_lettura_attenta|Lettura attenta del testo]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Combinatoria, Logica e Probabilita]]
**Risposta:** A
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*How many values of O*T*T*O (cryptarithm)*

> In equality
> Different letters represent different digits, while identical letters represent identical digits. How many different values can the product O•T•T•O take?
> A) 1
> B) 2
> C) 3
> D) 4
> E) 5


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_logica|Logic, games and strategies]]
**Metodo:** [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_lettura_attenta|Careful reading of the text]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q18" data-atom="q18" data-title="Quesito 18" data-tags="topic_combinatoria,topic_logica,method_colorazione,method_casework,skill_casework_accurato,skill_lettura_attenta"></span>

<div class="qlang-switch" data-default="it"></div>


*Con quali colori la cella ombreggiata (4 colori)*

![[src_kangourou_2009_cadet_marzo__prob18.png]]

> Vogliamo colorare le celle della griglia in
> figura usando i quattro colori diversi X, Y, Z, W
> in modo che due celle che sono a contatto non
> ricevano mai lo stesso colore (due celle si considerano a contatto se hanno in comune almeno un
> vertice). La figura mostra che alcuni colori sono
> già stati assegnati. Con quali colori può essere
> colorata la cella ombreggiata?
> A) Solo Y.
> B) Solo Z.
> C) Solo W.
> D) Indifferentemente Z o W.
> E) Non è possibile realizzare la colorazione.
> D.O.D.I.C.I
> T.R.E
> = Q.U.A.T.T.R.O
> 1
> 3
> π
> 4
> π + 2
> 16
> π
> 12
> 1
> 4
> 1
> 5
> X
> Y
> Z W
> Y
> Y
> 1/2
> 1/2
> Testi_09.qxp  15-04-2009  20:26  Pagina 18
> 
> Pag. 
> Pag. 19
> 19
> Kang 2009
> Kang 2009

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_colorazione|Colorazione / parita]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_lettura_attenta|Lettura attenta del testo]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** D
**Fonte:** [apri PDF p.3](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*With which colors is the shaded cell (4 colors)?*

![[src_kangourou_2009_cadet_marzo__prob18.png]]

> We want to color the cells of the grid in
> A figure using four different colors, X, Y, Z, and W, such that two adjacent cells never receive the same color (two cells are considered adjacent if they share at least one vertex). The figure shows that some colors have already been assigned. With which colors can the shaded cell be colored?
> A) Solo Y.
> B) Solo Z.
> C) Solo W.
> D) Indifferently Z or W.
> E) It is not possible to carry out the coloring.
> D.O.D.I.C.I T.R.E = Q.U.A.T.T.R.O 1 3 π 4 π + 2 16 π 12 1 4 1 5 X Y Z W Y Y 1/2 1/2 Testi_09.qxp 15-04-2009 20:26 Page 18
>
> Pag. Pag. 19 19 Kang 2009 Kang 2009


**Topic:** [[topic_combinatoria|Combinatorics]], [[topic_logica|Logic, games and strategies]]
**Metodo:** [[method_colorazione|Colouring / parity]], [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_lettura_attenta|Careful reading of the text]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q19" data-atom="q19" data-title="Quesito 19" data-tags="topic_geometria_piana,method_simmetria,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Misura angolo X prolungando due lati (9-agono)*

![[src_kangourou_2009_cadet_marzo__prob19.png]]

> In figura è rappresentato un poligono regolare con 9 lati. Quanti gradi misura l’angolo X evidenziato in figura, realizzato prolungando due dei lati?
> A) 40
> B) 45
> C) 50
> D) 55
> E) 60

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]
**Risposta:** E
**Fonte:** [apri PDF p.4](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Measure angle X by extending two sides (9-gon)*

![[src_kangourou_2009_cadet_marzo__prob19.png]]

> The figure shows a regular polygon with 9 sides. How many degrees does angle X, highlighted in the figure and formed by extending two of the sides, measure?
> A) 40
> B) 45
> C) 50
> D) 55
> E) 60


**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_simmetria|Using symmetry]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q20" data-atom="q20" data-title="Quesito 20" data-tags="topic_combinatoria,topic_funzionali,method_ricorsione,skill_riconoscimento_pattern,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Quadratini per il decimo disegno della sequenza*

![[src_kangourou_2009_cadet_marzo__prob20.png]]

> In figura sono mostrati i
> primi tre disegni di una sequenza: ciascuno di essi è costituito
> da quadratini di lato 1 che circondano nel modo indicato un
> buco quadrato (grigio in figura).
> Quanti quadratini di lato 1 sono
> necessari per costruire il decimo disegno della sequenza?
> A) 76
> B) 80
> C) 84
> D) 92
> E) 100
> I quesiti dal N. 21 al N. 30 valgono 5 punti ciascuno

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_funzionali|Equazioni funzionali / successioni]]
**Metodo:** [[method_ricorsione|Ricorsione]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Algebra e Analisi]]
**Risposta:** D
**Fonte:** [apri PDF p.4](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Squares for the tenth drawing in the sequence*

![[src_kangourou_2009_cadet_marzo__prob20.png]]

> In the figure, the are shown
> The first three drawings in a sequence: each of them consists of 1-unit squares that surround a square hole (shown in grey in the figure) in the manner indicated. How many 1-unit squares are needed to construct the tenth drawing in the sequence?
> A) 76
> B) 80
> C) 84
> D) 92
> E) 100
> Questions 21 to 30 are each worth 5 points.


**Topic:** [[topic_combinatoria|Combinatorics]], [[topic_funzionali|Functional equations / sequences]]
**Metodo:** [[method_ricorsione|Recursion]]
**Abilita:** [[skill_riconoscimento_pattern|Pattern recognition]], [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q21" data-atom="q21" data-title="Quesito 21" data-tags="topic_geometria_solida,topic_combinatoria,method_invarianti,method_grafi,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Quanti spigoli per tornare a P (destra/sinistra)*

![[src_kangourou_2009_cadet_marzo__prob21.png]]

> Ci muoviamo lungo gli spigoli del cubo in figura
> partendo dal punto P, nella direzione indicata dalla
> freccia. Alla fine del primo spigolo dobbiamo decidere se andare a destra o a sinistra e così pure alla
> fine di ogni spigolo che percorriamo successivamente: scegliamo alternando destra e sinistra.
> Quanti spigoli avremo percorso quando torneremo
> per la prima volta nel punto P?
> A) 2
> B) 4
> C) 6
> D) 9
> E) 12

**Topic:** [[topic_geometria_solida|Geometria solida]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_invarianti|Invarianti / monovarianti]], [[method_grafi|Teoria dei grafi]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]], [[Combinatoria, Logica e Probabilita]]
**Risposta:** C
**Fonte:** [apri PDF p.5](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*How many edges to return to P (right/left)*

![[src_kangourou_2009_cadet_marzo__prob21.png]]

> We move along the edges of the cube in the figure.
> Starting from point P, in the direction indicated by the arrow. At the end of the first edge, we have to decide whether to go right or left; the same applies at the end of each edge we traverse subsequently: we choose by alternating right and left. How many edges will we have traversed when we first return to point P?
> A) 2
> B) 4
> C) 6
> D) 9
> E) 12


**Topic:** [[topic_geometria_solida|Solid geometry]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_invarianti|Invariants / monovariants]], [[method_grafi|Graph theory]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q22" data-atom="q22" data-title="Quesito 22" data-tags="topic_combinatoria,topic_aritmetica,method_ricorsione,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Numeri di 10 cifre con cifre adiacenti che differiscono di 1*

> Quanti sono i numeri interi positivi di dieci cifre contenenti solo le
> cifre 1, 2 e 3 nei quali due qualsiasi cifre adiacenti differiscono di 1?
> A) 16
> B) 32
> C) 64
> D) 80
> E) 100

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_ricorsione|Ricorsione]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Combinatoria, Logica e Probabilita]]
**Risposta:** C
**Fonte:** [apri PDF p.5](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*10-digit numbers in which adjacent digits differ by 1*

> How many positive ten-digit integers contain only the digits 1, 2, and 3, and in which any two adjacent digits differ by 1?
> A) 16
> B) 32
> C) 64
> D) 80
> E) 100

**Topic:** [[topic_combinatoria|Combinatorics]], [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_ricorsione|Recursion]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q23" data-atom="q23" data-title="Quesito 23" data-tags="topic_aritmetica,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*A quale tacca corrisponde 1/4 (tra 1/5 e 1/3)*

![[src_kangourou_2009_cadet_marzo__prob23.png]]

> In figura è rappresentato il segmento di retta numerica compreso tra le frazioni 1/5 e 1/3, suddiviso da tacche in segmenti di ugual
> lunghezza. Allora 1/4 corrisponde alla tacca indicata con
> A) a 
> B) b
> C) c
> D) d
> E) e
> X
> P
> 1
> 5
> 1
> 3
> a
> b
> c
> d
> e
> Testi_09.qxp  15-04-2009  20:26  Pagina 19
> 
> Pag. 
> Pag. 20
> 20
> Kang 2009
> Kang 2009

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** A
**Fonte:** [apri PDF p.5](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Which mark corresponds to 1/4 (between 1/5 and 1/3)?*

![[src_kangourou_2009_cadet_marzo__prob23.png]]

> In the figure, the segment of the number line between the fractions 1/5 and 1/3 is shown, divided by marks into segments of equal length. Then 1/4 corresponds to the mark indicated by
> A) a 
> B) b
> C) c
> D) d
> E) e
> X P 1 5 1 3 a b c d e Testi_09.qxp 15-04-2009 20:26 Page 19
>
> Pag. Pag. 20 20 Kang 2009 Kang 2009

**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q24" data-atom="q24" data-title="Quesito 24" data-tags="topic_geometria_solida,method_simmetria,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Rapporto superfici otto parallelepipedi su cubo*

![[src_kangourou_2009_cadet_marzo__prob24.png]]

> Con tre tagli abbiamo suddiviso un grande
> cubo in otto parallelepipedi rettangoli. Qual è il
> rapporto tra la somma delle superfici totali di
> questi otto parallelepipedi e la superficie totale del cubo originario?
> A) 1:1
> B) 4:3
> C) 3:2
> D) 4:1
> E) 2:1

**Topic:** [[topic_geometria_solida|Geometria solida]]
**Metodo:** [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]
**Risposta:** E
**Fonte:** [apri PDF p.5](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Ratio of the surface areas of eight parallelepipeds to that of a cube*

![[src_kangourou_2009_cadet_marzo__prob24.png]]

> With three cuts, we divided a large
> A cube divided into eight rectangular parallelepipeds. What is the ratio of the sum of the total surface areas of these eight rectangular parallelepipeds to the total surface area of the original cube?
> A) 1:1
> B) 4:3
> C) 3:2
> D) 4:1
> E) 2:1


**Topic:** [[topic_geometria_solida|Solid geometry]]
**Metodo:** [[method_simmetria|Using symmetry]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q25" data-atom="q25" data-title="Quesito 25" data-tags="topic_aritmetica,method_fattorizzazione,method_casework,skill_manipolazione_algebrica,skill_casework_accurato,skill_lettura_attenta"></span>

<div class="qlang-switch" data-default="it"></div>


*Quanti N col divisore massimo = 45 volte il minimo*

> Quanti numeri interi positivi N soddisfano la seguente condizione: tra tutti i divisori di N, diversi da N e da 1, il maggiore è 45 volte
> il minore?
> A) 0
> B) 1
> C) 2
> D) 3
> E) più di 3

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_casework_accurato|Casework accurato]], [[skill_lettura_attenta|Lettura attenta del testo]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** C
**Fonte:** [apri PDF p.5](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Quanti N with the greatest common divisor = 45 times the minimum*

> How many positive integers N satisfy the following condition: among all divisors of N other than N and 1, the largest is 45 times the smallest?
> A) 0
> B) 1
> C) 2
> D) 3
> E) more than 3


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]], [[method_casework|Case analysis]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_casework_accurato|Careful case analysis]], [[skill_lettura_attenta|Careful reading of the text]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q26" data-atom="q26" data-title="Quesito 26" data-tags="topic_aritmetica,topic_geometria_piana,method_casework,skill_casework_accurato,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Minima lunghezza lato per 2009 quadrati interi*

> Un quadrato è stato suddiviso esattamente (cioè senza avanzi e
> senza sovrapposizioni) in 2009 quadrati. Se la lunghezza del lato di
> ciascuno dei quadrati di cui si parla è un numero intero, qual è la minima lunghezza del lato del quadrato originario che rende possibile questa scomposizione?
> A) 46
> B) 47
> C) 503
> D) Un numero diverso
> dai precedenti.
> E) Tale scomposizione non è realizzabile.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Geometria]]
**Risposta:** D
**Fonte:** [apri PDF p.5](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Minimum side length for 2009 whole squares*

> A square has been divided exactly (that is, without remainders and without overlaps) into 2009 squares. If the side length of each of the squares in question is an integer, what is the smallest side length of the original square that makes this decomposition possible?
> A) 46
> B) 47
> C) 503
> D) A different number
> from the previous ones.
> E) Such a decomposition is not feasible.


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Geometria|Geometry]]



<span class="atom-split" id="q27" data-atom="q27" data-title="Quesito 27" data-tags="topic_geometria_piana,topic_logica,method_casework,skill_casework_accurato,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Quali angoli del quadrilatero sono < 180 gradi*

> In un quadrilatero non intrecciato PQRS il lato PQ misura 2006,
> il lato QR misura 2008, il lato RS misura 2007 e il lato SP misura
> 2009. Quali angoli interni del quadrilatero sono necessariamente
> minori di 180°?
> A) P, Q, R, S
> B) P, Q, R
> C) Q, R, S
> D) P, Q, S
> E) P, R, S

**Topic:** [[topic_geometria_piana|Geometria piana]], [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]], [[Combinatoria, Logica e Probabilita]]
**Risposta:** E
**Fonte:** [apri PDF p.5](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Which angles of the quadrilateral are < 180 degrees?*

> In a simple quadrilateral PQRS, side PQ measures 2006, side QR measures 2008, side RS measures 2007, and side SP measures
> 2009. Which interior angles of the quadrilateral are necessarily
> Less than 180°?
> A) P, Q, R, S
> B) P, Q, R
> C) Q, R, S
> D) P, Q, S
> E) P, R, S


**Topic:** [[topic_geometria_piana|Plane geometry]], [[topic_logica|Logic, games and strategies]]
**Metodo:** [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q28" data-atom="q28" data-title="Quesito 28" data-tags="topic_geometria_piana,method_disuguaglianze,skill_ragionamento_geometrico,skill_modellizzazione,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Area del triangolo (sovrapposizioni col quadrato)*

> Sovrapponendo un quadrato di lato 6 centimetri a un triangolo
> posso coprire al massimo il 60% della superficie di tale triangolo.
> Sovrapponendo il triangolo al quadrato posso coprire al massimo i 2/3
> della superficie del quadrato. Qual è in centimetri quadrati l’area del
> triangolo?
> A) 22,8
> B) 24
> C) 36
> D) 40
> E) 60

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_disuguaglianze|Disuguaglianze classiche]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Geometria]]
**Risposta:** D
**Fonte:** [apri PDF p.6](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Area of the triangle (overlaps with the square)*

> By superimposing a square with a side length of 6 centimeters on a triangle, I can cover at most 60% of the triangle's area. By superimposing the triangle on the square, I can cover at most 2/3 of the square's area. What is the area of the triangle in square centimeters?
> A) 22,8
> B) 24
> C) 36
> D) 40
> E) 60


**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_disuguaglianze|Classical inequalities]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_modellizzazione|Modelling / translating the text]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Geometria|Geometry]]



<span class="atom-split" id="q29" data-atom="q29" data-title="Quesito 29" data-tags="topic_aritmetica,topic_combinatoria,method_estremalita,method_grafi,method_casework,skill_casework_accurato,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="it"></div>


*Massimi numeri allineabili (divisibilita adiacenti)*

> Pinocchio ha scritto in sequenza alcuni numeri interi positivi tutti
> diversi fra loro e minori di 11. Il Grillo parlante osserva che in ogni
> coppia di numeri adiacenti, così come li ha allineati Pinocchio, ce n’è
> uno che è divisibile per l’altro. Quanti numeri può aver scritto al massimo Pinocchio?
> A) 6
> B) 7
> C) 8
> D) 9
> E) 10
> Testi_09.qxp  15-04-2009  20:26  Pagina 20
> 
> Pag. 
> Pag. 21
> 21
> Kang 2009
> Kang 2009

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_estremalita|Principio di estremalita]], [[method_grafi|Teoria dei grafi]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Combinatoria, Logica e Probabilita]]
**Risposta:** D
**Fonte:** [apri PDF p.6](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Maximum alignable numbers (adjacent divisibility)*

> Pinocchio wrote, in sequence, some positive integers, all different from one another and less than 11. The Talking Cricket notes that in every pair of adjacent numbers, as Pinocchio arranged them, one of the numbers is divisible by the other. What is the maximum number of numbers Pinocchio could have written?
> A) 6
> B) 7
> C) 8
> D) 9
> E) 10
> Testi_09.qxp 15-04-2009 20:26 Page 20
>
> Pag. Pag. 21 21 Kang 2009 Kang 2009


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_estremalita|Extremal principle]], [[method_grafi|Graph theory]], [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_modellizzazione|Modelling / translating the text]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q30" data-atom="q30" data-title="Quesito 30" data-tags="topic_geometria_piana,topic_trigonometria,method_trigonometria,skill_ragionamento_geometrico,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Differenza BC-AB (bisettrice lunga 2)*

> In un triangolo ABC l’angolo in B misura 20 gradi e l’angolo in C
> misura 40 gradi. La lunghezza della bisettrice dell’angolo in A è 2.
> Quanto vale la differenza fra la lunghezza di BC e la lunghezza di AB?
> A) 4
> B) 2
> C) 1,5
> D) 1
> E) Un valore diverso
> Testi_09.qxp  15-04-2009  20:26  Pagina 21
> 
>  
> 1
> 2009 
> Categoria Cadet 
> Per studenti del terzo anno della scuola secondaria di primo grado o  
> del primo anno della scuola secondaria di secondo grado

**Topic:** [[topic_geometria_piana|Geometria piana]], [[topic_trigonometria|Trigonometria]]
**Metodo:** [[method_trigonometria|Tecniche trigonometriche]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Geometria]]
**Risposta:** B
**Fonte:** [apri PDF p.6](https://drive.google.com/file/d/1uxK-B3XI9dfpHztd-aHw3UGa75rjsR5i/view)


<div class="qlang-split" data-lang="en"></div>


*Difference BC-AB (long bisector 2)*

> In triangle ABC, the angle at B measures 20 degrees and the angle at C measures 40 degrees. The length of the angle bisector of the angle at A is 2. What is the difference between the length of BC and the length of AB?
> A) 4
> B) 2
> C) 1,5
> D) 1
> E) A different value
> Testi_09.qxp 15-04-2009 20:26 Page 21
>
>
> 1 2009 Cadet Category For students in the third year of lower secondary school or the first year of upper secondary school


**Topic:** [[topic_geometria_piana|Plane geometry]], [[topic_trigonometria|Trigonometry]]
**Metodo:** [[method_trigonometria|Trigonometric techniques]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Geometria|Geometry]]
