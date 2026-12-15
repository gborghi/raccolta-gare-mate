---
title: Gara Nazionale Classi Prime 2019
tipo: gara
competition: Gara Nazionale Classi Prime 2019
family: archimede
year: '2019'
level: Classi Prime
description: >-
  Gara Nazionale Classi Prime 2019: 18 quesiti (Italia). Argomenti principali:
  Aritmetica / Teoria dei Numeri, Combinatoria, Algebra.
---
<div class="atom-reader" data-gara="Quesiti/src_garaprime_2019"></div>



<span class="atom-split" id="q01" data-atom="q01" data-title="Quesito 1" data-tags="topic_aritmetica,method_fattorizzazione,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Cifre binarie del prodotto delle prime 10 potenze di 8*

> Sia n il prodotto delle prime 10 potenze di 8, cioè n = 80 ·81 ·82 ·. . .·89.
> Quante cifre ha la rappresentazione binaria di n?
> A 136
> B 49
> C 91
> D 120
> E 27
> F 28

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1GTzdagqUQpCUSYBLrYJmJaKl7DQUIbtK/view)


<div class="qlang-split" data-lang="en"></div>


*Binary digits of the product of the first 10 powers of 8*

> Let n be the product of the first 10 powers of 8, that is, n = 8^0 · 8^1 · 8^2 · ... · 8^9. How many digits does the binary representation of n have? A 136 B 49 C 91 D 120 E 27 F 28


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q02" data-atom="q02" data-title="Quesito 2" data-tags="topic_combinatoria,method_conteggio,method_simmetria,skill_conteggio_sistematico,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Differenza bianche-nere in tabella 81x81 a cornici*

![[src_garaprime_2019__prob2.png]]

```tikz
\begin{document}
\begin{tikzpicture}[scale=0.4]
  \fill[black] (1,1) rectangle (2,2);
  \fill[black] (1,2) rectangle (2,3);
  \fill[black] (1,3) rectangle (2,4);
  \fill[black] (1,4) rectangle (2,5);
  \fill[black] (1,5) rectangle (2,6);
  \fill[black] (1,6) rectangle (2,7);
  \fill[black] (1,7) rectangle (2,8);
  \fill[black] (2,1) rectangle (3,2);
  \fill[black] (2,7) rectangle (3,8);
  \fill[black] (3,1) rectangle (4,2);
  \fill[black] (3,3) rectangle (4,4);
  \fill[black] (3,4) rectangle (4,5);
  \fill[black] (3,5) rectangle (4,6);
  \fill[black] (3,7) rectangle (4,8);
  \fill[black] (4,1) rectangle (5,2);
  \fill[black] (4,3) rectangle (5,4);
  \fill[black] (4,5) rectangle (5,6);
  \fill[black] (4,7) rectangle (5,8);
  \fill[black] (5,1) rectangle (6,2);
  \fill[black] (5,3) rectangle (6,4);
  \fill[black] (5,4) rectangle (6,5);
  \fill[black] (5,5) rectangle (6,6);
  \fill[black] (5,7) rectangle (6,8);
  \fill[black] (6,1) rectangle (7,2);
  \fill[black] (6,7) rectangle (7,8);
  \fill[black] (7,1) rectangle (8,2);
  \fill[black] (7,2) rectangle (8,3);
  \fill[black] (7,3) rectangle (8,4);
  \fill[black] (7,4) rectangle (8,5);
  \fill[black] (7,5) rectangle (8,6);
  \fill[black] (7,6) rectangle (8,7);
  \fill[black] (7,7) rectangle (8,8);
  \draw[step=1] (0,0) grid (9,9);
\end{tikzpicture}
\end{document}
```

> Le caselle di una tabella 9 × 9 sono colorate di bianco e nero (vedi
> figura). La casella centrale è bianca, poi le cornici che via via la circondano sono
> alternativamente nere e bianche.
> figura 1
> Si immagini di fare la stessa cosa con una tabella 81 × 81. Qual è, in questa
> nuova tabella, la differenza tra il numero di caselle bianche e il numero di caselle
> nere?
> A 161
> B 321
> C 81
> D 167
> E 319
> F 1

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]], [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1GTzdagqUQpCUSYBLrYJmJaKl7DQUIbtK/view)


<div class="qlang-split" data-lang="en"></div>


*Black-and-white difference in an 81x81 table with borders*

![[src_garaprime_2019__prob2.png]]

```tikz
\begin{document}
\begin{tikzpicture}[scale=0.4]
  \fill[black] (1,1) rectangle (2,2);
  \fill[black] (1,2) rectangle (2,3);
  \fill[black] (1,3) rectangle (2,4);
  \fill[black] (1,4) rectangle (2,5);
  \fill[black] (1,5) rectangle (2,6);
  \fill[black] (1,6) rectangle (2,7);
  \fill[black] (1,7) rectangle (2,8);
  \fill[black] (2,1) rectangle (3,2);
  \fill[black] (2,7) rectangle (3,8);
  \fill[black] (3,1) rectangle (4,2);
  \fill[black] (3,3) rectangle (4,4);
  \fill[black] (3,4) rectangle (4,5);
  \fill[black] (3,5) rectangle (4,6);
  \fill[black] (3,7) rectangle (4,8);
  \fill[black] (4,1) rectangle (5,2);
  \fill[black] (4,3) rectangle (5,4);
  \fill[black] (4,5) rectangle (5,6);
  \fill[black] (4,7) rectangle (5,8);
  \fill[black] (5,1) rectangle (6,2);
  \fill[black] (5,3) rectangle (6,4);
  \fill[black] (5,4) rectangle (6,5);
  \fill[black] (5,5) rectangle (6,6);
  \fill[black] (5,7) rectangle (6,8);
  \fill[black] (6,1) rectangle (7,2);
  \fill[black] (6,7) rectangle (7,8);
  \fill[black] (7,1) rectangle (8,2);
  \fill[black] (7,2) rectangle (8,3);
  \fill[black] (7,3) rectangle (8,4);
  \fill[black] (7,4) rectangle (8,5);
  \fill[black] (7,5) rectangle (8,6);
  \fill[black] (7,6) rectangle (8,7);
  \fill[black] (7,7) rectangle (8,8);
  \draw[step=1] (0,0) grid (9,9);
\end{tikzpicture}
\end{document}
```

> The cells of a 9 × 9 grid are colored white and black (see figure). The central cell is white, and the frames that successively surround it are alternately black and white. Figure 1 Imagine doing the same thing with an 81 × 81 grid. In this new grid, what is the difference between the number of white cells and the number of black cells? A 161 B 321 C 81 D 167 E 319 F 1


**Topic:** [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_conteggio|Combinatorial counting]], [[method_simmetria|Using symmetry]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q03" data-atom="q03" data-title="Quesito 3" data-tags="topic_combinatoria,method_conteggio,skill_riconoscimento_pattern,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Quale parola ha il maggior numero di anagrammi*

> Quale tra le seguenti parole ha il maggior numero di anagrammi?
> (Considerare tutti gli anagrammi, anche quelli senza senso)
> A CANNE
> B CANE
> C CENE
> D CANNA
> E NANNE
> F NANNA

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1GTzdagqUQpCUSYBLrYJmJaKl7DQUIbtK/view)


<div class="qlang-split" data-lang="en"></div>


*Which word has the most anagrams?*

> Which of the following words has the greatest number of anagrams? (Consider all anagrams, including those that make no sense.) A CANNE B CANE C CENE D CANNA E NANNE F NANNA


**Topic:** [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_conteggio|Combinatorial counting]]
**Abilita:** [[skill_riconoscimento_pattern|Pattern recognition]], [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q04" data-atom="q04" data-title="Quesito 4" data-tags="topic_combinatoria,method_conteggio,method_estremalita,skill_casework_accurato,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="it"></div>


*Massima distanza tra anagrammi di MAMMMMME*

> La distanza tra due anagrammi di una stessa parola è il minimo numero
> di scambi tra lettere consecutive che devo fare per trasformare uno dei due
> nell’altro. Ad esempio ACTA ha distanza 1 da ATCA e distanza 2 da ATAC.
> Qual è la massima distanza che può esserci tra MAMMMMME e uno dei suoi
> anagrammi?
> A 12
> B 14
> C 11
> D 10
> E 6
> F 9

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]], [[method_estremalita|Principio di estremalita]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1GTzdagqUQpCUSYBLrYJmJaKl7DQUIbtK/view)


<div class="qlang-split" data-lang="en"></div>


*Maximum distance between anagrams of MAMMMMME*

> The distance between two anagrams of the same word is the minimum number of swaps between adjacent letters I must perform to turn one of the two into the other. For example, ACTA is at distance 1 from ATCA and at distance 2 from ATAC. What is the maximum distance that can exist between MAMMMMME and one of its anagrams? A 12 B 14 C 11 D 10 E 6 F 9


**Topic:** [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_conteggio|Combinatorial counting]], [[method_estremalita|Extremal principle]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_modellizzazione|Modelling / translating the text]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q05" data-atom="q05" data-title="Quesito 5" data-tags="topic_combinatoria,method_casi_conteggio,skill_conteggio_sistematico,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="it"></div>


*Modi di dare 10 Euro con monete da 2,1,0.5*

> Luca ha solo monete da 2 Euro, 1 Euro e 50 centesimi, ma ne ha
> tantissime (più di 20) per ciascuno dei 3 tipi. In quanti modi diversi può dare
> 10 Euro a Claudia?
> A 36
> B 27
> C 40
> D 28
> E 25
> F 12

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_casi_conteggio|Conteggio per casi]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1GTzdagqUQpCUSYBLrYJmJaKl7DQUIbtK/view)


<div class="qlang-split" data-lang="en"></div>


*Ways of giving 10 euros using 2-euro, 1-euro, and 0.5-euro coins*

> Luca has only 2-euro, 1-euro, and 50-cent coins, but he has a great many of them (more than 20) of each of the three types. In how many different ways can he give Claudia 10 euros? A 36 B 27 C 40 D 28 E 25 F 12


**Topic:** [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_casi_conteggio|Counting by cases]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]], [[skill_modellizzazione|Modelling / translating the text]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q06" data-atom="q06" data-title="Quesito 6" data-tags="topic_algebra,method_fattorizzazione,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Valore di n^2 - (n+4)(n-4) con n grande*

> Quanto vale 8881115550002 −888111555004 · 888111554996?
> A 16
> B 0
> C −4
> D 12
> E 18
> F nessuna delle altre risposte è esatta

**Topic:** [[topic_algebra|Algebra]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Algebra e Analisi]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1GTzdagqUQpCUSYBLrYJmJaKl7DQUIbtK/view)


<div class="qlang-split" data-lang="en"></div>


*Value of n^2 - (n+4)(n-4) for large n*

> What is the value of 8881115550002 −888111555004 · 888111554996? A 16 B 0 C −4 D 12 E 18 F None of the other answers is correct

**Topic:** [[topic_algebra|Algebra]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q07" data-atom="q07" data-title="Quesito 7" data-tags="topic_aritmetica,topic_logica,method_ricorsione,method_casework,skill_modellizzazione,skill_casework_accurato,skill_lettura_attenta"></span>

<div class="qlang-switch" data-default="it"></div>


*Orario finale della somma parallela di 200 foglietti*

> L’insegnante di informatica della 3aD, per far capire ai suoi 20 alunni
> le finezze del calcolo parallelo, assegna loro il compito di sommare 200 numeri. I
> ragazzi si organizzano in modo da parallelizzare il lavoro. Scrivono i 200 numeri
> su 200 foglietti e li mettono in un cesto, poi impostano una sveglia in modo che,
> a partire dalle ore 10:00, suoni ogni 5 minuti. Al primo squillo della sveglia,
> ciascuno di loro prende dal cesto due foglietti, torna al posto, li somma, scrive il
> risultato su un nuovo foglietto e corre a rimetterlo nel cesto prima che la sveglia
> suoni di nuovo.
> Ripetono questa operazione ad ogni squillo finch´e nel cesto
> rimane un solo foglietto, che contiene quindi la somma richiesta. Ovviamente,
> nei turni in cui i foglietti nel cesto sono meno di 40, alcuni ragazzi devono
> rimanere fermi.
> Che ore sono quando, per la prima volta, la sveglia squilla e c’è un solo biglietto
> nel cesto?
> A
> 11:10
> B
> 10:55
> C
> 11:00
> D
> 11:05
> E
> 11:15
> F
> 10:50

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_logica|Logica, giochi, strategie]]
**Metodo:** [[method_ricorsione|Ricorsione]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_casework_accurato|Casework accurato]], [[skill_lettura_attenta|Lettura attenta del testo]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Combinatoria, Logica e Probabilita]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1GTzdagqUQpCUSYBLrYJmJaKl7DQUIbtK/view)


<div class="qlang-split" data-lang="en"></div>


*Final time of the parallel summation of 200 slips*

> The computer science teacher of Class 3D, to help her 20 students understand the nuances of parallel computing, assigns them the task of adding 200 numbers. The students organize themselves so as to parallelize the work. They write the 200 numbers on 200 slips of paper and put them in a basket, then set an alarm so that, starting at 10:00 a.m., it rings every 5 minutes. At the first ring of the alarm, each of them takes two slips from the basket, returns to their seat, adds the numbers on them, writes the result on a new slip, and runs to put it back in the basket before the alarm rings again. They repeat this operation at each ring until only one slip remains in the basket; that slip therefore contains the required sum. Obviously, during the rounds when there are fewer than 40 slips in the basket, some of the students have to stay put. What time is it when the alarm rings for the first time and there is only one slip in the basket? A 11:10 B 10:55 C 11:00 D 11:05 E 11:15 F 10:50


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_logica|Logic, games and strategies]]
**Metodo:** [[method_ricorsione|Recursion]], [[method_casework|Case analysis]]
**Abilita:** [[skill_modellizzazione|Modelling / translating the text]], [[skill_casework_accurato|Careful case analysis]], [[skill_lettura_attenta|Careful reading of the text]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q08" data-atom="q08" data-title="Quesito 8" data-tags="topic_aritmetica,method_fattorizzazione,skill_riconoscimento_pattern,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Quali tra a,b,c sono cubi perfetti*

> Siano dati i numeri a = 132132, b = 913 −324 e c = 998800. Quali di
> essi sono dei cubi perfetti?
> A solo b
> B solo a e b
> C solo a e c
> D solo b e c
> E tutti
> F nessuno

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1GTzdagqUQpCUSYBLrYJmJaKl7DQUIbtK/view)


<div class="qlang-split" data-lang="en"></div>


*Which of a, b, c are perfect cubes?*

> Let the numbers a = 132132, b = 913 −324, and c = 998800 be given. Which of them are perfect cubes? A only b B only a and b C only a and c D only b and c E all F none


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_riconoscimento_pattern|Pattern recognition]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q09" data-atom="q09" data-title="Quesito 9" data-tags="topic_aritmetica,skill_modellizzazione,skill_manipolazione_algebrica,skill_lettura_attenta"></span>

<div class="qlang-switch" data-default="it"></div>


*140 Pollici in Spanne*

> L’isola Kenoncè adotta, per misurare le lunghezze, 4 diverse unità di
> misura: il Pollice, il Mignolo, l’Indice e la Spanna. Sappiamo che 7 Indici
> sono lunghi quanto 5 Spanne, 21 Mignoli quanto 20 Pollici e 2 Indici quanto
> 3 Mignoli.
> A quante Spanne equivalgono 140 Pollici?
> A 70
> B 105
> C 630
> D 42
> E 450
> F 12

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Abilita:** [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_lettura_attenta|Lettura attenta del testo]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1GTzdagqUQpCUSYBLrYJmJaKl7DQUIbtK/view)


<div class="qlang-split" data-lang="en"></div>


*140 Inches in Spans*

> On the island of Kenoncè, 4 different units of measurement are used to measure lengths: the Thumb, the Little Finger, the Index Finger, and the Span. We know that 7 Index Fingers are as long as 5 Spans, 21 Little Fingers are as long as 20 Thumbs, and 2 Index Fingers are as long as 3 Little Fingers. How many Spans are equivalent to 140 Thumbs? A 70 B 105 C 630 D 42 E 450 F 12


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Abilita:** [[skill_modellizzazione|Modelling / translating the text]], [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_lettura_attenta|Careful reading of the text]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q10" data-atom="q10" data-title="Quesito 10" data-tags="topic_aritmetica,method_conteggio,method_fattorizzazione,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Divisori dispari di 8100 multipli di 5*

> Quanti sono i divisori positivi dispari di 8100 che sono multipli di 5?
> A 10
> B 15
> C 9
> D 30
> E 12
> F 18

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]], [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1GTzdagqUQpCUSYBLrYJmJaKl7DQUIbtK/view)


<div class="qlang-split" data-lang="en"></div>


*Odd divisors of 8100 that are multiples of 5*

> How many positive odd divisors of 8100 are multiples of 5? A 10 B 15 C 9 D 30 E 12 F 18


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_conteggio|Combinatorial counting]], [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q11" data-atom="q11" data-title="Quesito 11" data-tags="topic_probabilita,topic_algebra,topic_disuguaglianze,method_estremalita,skill_modellizzazione,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Massimo numero di ragazze con voto 100 date le medie*

> Tutta la classe 5aM (composta da 10 maschi e 8 femmine) ha superato l’esame
> di maturità: ogni voto era compreso tra 60 e 100. La media dei voti dei maschi
> è stata 76 mentre quella complessiva è stata 80. Quante sono state, al massimo,
> le ragazze che hanno preso 100?
> A 5
> B 1
> C 2
> D 3
> E 4
> F 6

**Topic:** [[topic_probabilita|Probabilita e statistica]], [[topic_algebra|Algebra]], [[topic_disuguaglianze|Disuguaglianze]]
**Metodo:** [[method_estremalita|Principio di estremalita]]
**Abilita:** [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Algebra e Analisi]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1GTzdagqUQpCUSYBLrYJmJaKl7DQUIbtK/view)


<div class="qlang-split" data-lang="en"></div>


*Maximum number of girls with a score of 100 given the averages*

> The entire 5M class (comprising 10 boys and 8 girls) passed the final secondary school examination: each grade was between 60 and 100. The average grade for the boys was 76, while the overall average was 80. What was the maximum number of girls who scored 100? A 5 B 1 C 2 D 3 E 4 F 6


**Topic:** [[topic_probabilita|Probability and statistics]], [[topic_algebra|Algebra]], [[topic_disuguaglianze|Inequalities]]
**Metodo:** [[method_estremalita|Extremal principle]]
**Abilita:** [[skill_modellizzazione|Modelling / translating the text]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q12" data-atom="q12" data-title="Quesito 12" data-tags="topic_aritmetica,topic_algebra,method_telescoping,skill_riconoscimento_pattern,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Somma di repunit binari n1+...+n10*

> Per ogni intero positivo k indichiamo con nk quel numero intero positivo la cui
> rappresentazione binaria ha esattamente k cifre e sono tutte uguali a 1.
> Quanto vale n1 + n2 + n3 + . . . + n10?
> A 2036
> B 2048
> C 1048
> D 1536
> E 2064
> F 1792

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_algebra|Algebra]]
**Metodo:** [[method_telescoping|Somme telescopiche]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Algebra e Analisi]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1GTzdagqUQpCUSYBLrYJmJaKl7DQUIbtK/view)


<div class="qlang-split" data-lang="en"></div>


*Sum of repunit numbers n1+...+n10*

> For each positive integer k, let nk denote that positive integer whose binary representation has exactly k digits, all of which are equal to 1. What is the value of n1 + n2 + n3 + ... + n10? A 2036 B 2048 C 1048 D 1536 E 2064 F 1792


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_algebra|Algebra]]
**Metodo:** [[method_telescoping|Telescoping sums]]
**Abilita:** [[skill_riconoscimento_pattern|Pattern recognition]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q13" data-atom="q13" data-title="Quesito 13" data-tags="topic_combinatoria,method_conteggio,skill_casework_accurato,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Numero di tassellazioni 4x4 con vincolo sul segmento*

![[src_garaprime_2019__prob13.png]]

```tikz
\begin{document}
\begin{tikzpicture}[scale=0.8]
  \draw (0,0) grid (4,4);
  \draw[line width=2pt] (1,2) -- (3,2);
\end{tikzpicture}
\end{document}
```

> Trovare in quanti modi diversi è possibile ricoprire completamente la seguente
> griglia 4 × 4 con tasselli 1 × 2, con la restrizione che i tasselli non possono essere
> messi a cavallo del segmento orizzontale segnato in grassetto.
> figura 2
> I tasselli possono essere ruotati ma non possono essere sovrapposti.
> A 26
> B 12
> C 32
> D 45
> E 30
> F 36

**Topic:** [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1GTzdagqUQpCUSYBLrYJmJaKl7DQUIbtK/view)


<div class="qlang-split" data-lang="en"></div>


*Number of 4x4 tilings with a constraint on the segment*

![[src_garaprime_2019__prob13.png]]

```tikz
\begin{document}
\begin{tikzpicture}[scale=0.8]
  \draw (0,0) grid (4,4);
  \draw[line width=2pt] (1,2) -- (3,2);
\end{tikzpicture}
\end{document}
```

> Find the number of different ways in which the following 4 × 4 grid can be completely covered with 1 × 2 dominoes, subject to the restriction that the dominoes cannot straddle the horizontal segment marked in bold. Figure 2 The dominoes may be rotated but may not overlap. A 26 B 12 C 32 D 45 E 30 F 36


**Topic:** [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_conteggio|Combinatorial counting]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q14" data-atom="q14" data-title="Quesito 14" data-tags="topic_aritmetica,topic_combinatoria,method_congruenze,method_conteggio,method_fattorizzazione,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Coppie (a,b) divisori di 60060 con MCD=6*

> In quanti modi posso scegliere la coppia di interi (a, b), con a < b, in modo che
> a e b siano entrambi divisori di 60060, ma che MCD(a, b) = 6?
> A 121
> B 128
> C 364
> D 60
> E 32
> F 81

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_conteggio|Conteggio combinatorio]], [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Combinatoria, Logica e Probabilita]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1GTzdagqUQpCUSYBLrYJmJaKl7DQUIbtK/view)


<div class="qlang-split" data-lang="en"></div>


*Pairs (a,b) of divisors of 60060 with GCD=6*

> In how many ways can I choose the pair of integers (a, b), with a < b, such that both a and b are divisors of 60060 but GCD(a, b) = 6? A 121 B 128 C 364 D 60 E 32 F 81


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]], [[method_conteggio|Combinatorial counting]], [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]



<span class="atom-split" id="q15" data-atom="q15" data-title="Quesito 15" data-tags="topic_algebra,topic_aritmetica,method_fattorizzazione,skill_manipolazione_algebrica,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Numero di primi nella fattorizzazione di p(19,18)*

> Dato il polinomio p(x, y) = x5 +x4y +x3y2 +x2y3 +xy4 +y5, sia n = p(19, 18),
> cioè n è il numero che si ottiene sostituendo i valori x = 19 e y = 18 nel
> polinomio.
> Quanti diversi numeri primi compaiono nella fattorizzazione di n?
> A 4
> B 3
> C 5
> D 6
> E 7
> F più di 7

**Topic:** [[topic_algebra|Algebra]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Algebra e Analisi]], [[Aritmetica e Teoria dei Numeri]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1GTzdagqUQpCUSYBLrYJmJaKl7DQUIbtK/view)


<div class="qlang-split" data-lang="en"></div>


*Number of primes in the factorization of p(19,18)*

> Given the polynomial p(x, y) = x5 + x4y + x3y2 + x2y3 + xy4 + y5, let n = p(19, 18), that is, n is the number obtained by substituting x = 19 and y = 18 into the polynomial. How many distinct prime numbers appear in the factorization of n? A 4 B 3 C 5 D 6 E 7 F more than 7


**Topic:** [[topic_algebra|Algebra]], [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Algebra e Analisi|Algebra and analysis]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q16" data-atom="q16" data-title="Quesito 16" data-tags="topic_geometria_solida,topic_aritmetica,topic_algebra,method_casework,skill_casework_accurato,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Somma degli spigoli del parallelepipedo con 60 cubetti*

> Il piccolo Luca ha 60 cubetti di legno, tutti con lo spigolo di 1 cm. Utilizzandoli
> tutti costruisce un parallelepipedo con la superficie totale di 104 cm2. Quanto
> vale, espressa in centimetri, la somma delle lunghezze di tutti gli spigoli del
> parallelepipedo?
> A 52
> B 36
> C 56
> D 64
> E 72
> F 80

**Topic:** [[topic_geometria_solida|Geometria solida]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_algebra|Algebra]]
**Metodo:** [[method_casework|Analisi per casi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Geometria]], [[Aritmetica e Teoria dei Numeri]], [[Algebra e Analisi]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1GTzdagqUQpCUSYBLrYJmJaKl7DQUIbtK/view)


<div class="qlang-split" data-lang="en"></div>


*Sum of the edges of the parallelepiped with 60 cubes*

> Little Luca has 60 wooden cubes, each with an edge length of 1 cm. Using all of them, he builds a parallelepiped with a total surface area of 104 cm². What is the sum, expressed in centimeters, of the lengths of all the edges of the parallelepiped? A 52 B 36 C 56 D 64 E 72 F 80


**Topic:** [[topic_geometria_solida|Solid geometry]], [[topic_aritmetica|Arithmetic / Number theory]], [[topic_algebra|Algebra]]
**Metodo:** [[method_casework|Case analysis]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Geometria|Geometry]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Algebra e Analisi|Algebra and analysis]]



<span class="atom-split" id="q17" data-atom="q17" data-title="Quesito 17" data-tags="topic_aritmetica,method_congruenze,method_fattorizzazione,method_casework,skill_manipolazione_algebrica,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Divisori di n sapendo che 30n ne ha 45*

> Del numero intero positivo n sappiamo che 30n ha 45 divisori positivi (contando
> anche 1 e 30n). Quanti sono i divisori positivi di n?
> A 16
> B 42
> C 36
> D 12
> E 24
> F 32

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_casework_accurato|Casework accurato]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1GTzdagqUQpCUSYBLrYJmJaKl7DQUIbtK/view)


<div class="qlang-split" data-lang="en"></div>


*Divisors of n, knowing that 30n has 45 divisors*

> Of the positive integer n, we know that 30n has 45 positive divisors (including 1 and 30n). How many positive divisors does n have? A 16 B 42 C 36 D 12 E 24 F 32


**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]], [[method_fattorizzazione|Factorisation / algebraic manipulation]], [[method_casework|Case analysis]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]



<span class="atom-split" id="q18" data-atom="q18" data-title="Quesito 18" data-tags="topic_geometria_piana,topic_combinatoria,method_estremalita,skill_ragionamento_geometrico,skill_astrazione"></span>

<div class="qlang-switch" data-default="it"></div>


*Minimo triangolo che contiene 2019 punti dati i triangoli*

> Sia I un insieme di 2019 punti nel piano, dei quali non conosciamo le posizioni.
> L’unica informazione che abbiamo su I è che, comunque si prendano in I tre
> punti A, B e C, l’area del triangolo ABC non supera mai 2018 cm2.
> Si consideri l’affermazione: ”Esiste un triangolo che contiene tutto I e la cui
> area, espressa in cm2, vale λ.”
> Qual è, tra quelli proposti sotto, il più piccolo valore di λ per il quale possiamo
> essere sicuri che tale affermazione sia vera?
> A 8072
> B 8073
> C 2018
> D 2019
> E 4035
> F 4036
> 1
> 
> Soluzioni
> Qui di seguito trovate le soluzioni in forma scritta. Alcune soluzioni in forma di
> video verranno successivamente pubblicate sul canale YouTube:
> problemisvolti.it

**Topic:** [[topic_geometria_piana|Geometria piana]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_estremalita|Principio di estremalita]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_astrazione|Astrazione / generalizzazione]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Geometria]]
**Risposta:** A
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1GTzdagqUQpCUSYBLrYJmJaKl7DQUIbtK/view)


<div class="qlang-split" data-lang="en"></div>


*Minimum triangle containing 2019 data points, the triangles*

> Let I be a set of 2019 points in the plane, whose positions we do not know. The only information we have about I is that, no matter which three points A, B, and C are chosen from I, the area of triangle ABC never exceeds 2018 cm². Consider the statement: "There exists a triangle that contains all of I and whose area, expressed in cm², is λ." Among the values proposed below, what is the smallest value of λ for which we can be certain that this statement is true? A 8072 B 8073 C 2018 D 2019 E 4035 F 4036 1
>
> Solutions Below you will find the solutions in written form. Some solutions in video format will be published later on the YouTube channel: problemisvolti.it

**Topic:** [[topic_geometria_piana|Plane geometry]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_estremalita|Extremal principle]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_astrazione|Abstraction / generalisation]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Geometria|Geometry]]
