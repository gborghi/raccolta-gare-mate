---
title: Kangourou Coppa Squadre Junior 2020 Finale
tipo: gara
competition: Kangourou Coppa Squadre Junior 2020 Finale
family: kangourou
year: '2020'
level: squadre
description: >-
  Kangourou Coppa Squadre Junior 2020 Finale: 15 quesiti (squadre, Italia).
  Argomenti principali: Aritmetica / Teoria dei Numeri, Algebra, Combinatoria.
---
<div class="atom-reader" data-gara="Quesiti/src_kangourou_2020_squadre_junior_f"></div>



<span class="atom-split" id="q01" data-atom="q01" data-title="Quesito 1" data-tags="topic_algebra,topic_aritmetica,method_disuguaglianze,method_fattorizzazione,skill_manipolazione_algebrica,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="it"></div>


*Massimo N per sconto k% limitato a 4 ingressi*

> Lo sconto 
> La direzione di un museo, per avviare una campagna promozionale, intende concedere lo sconto del 
> k% sul prezzo del biglietto di ingresso ai gruppi di k persone che acquisteranno un biglietto 
> cumulativo. Non vuole però che l’entità dello sconto superi l’equivalente di 4 ingressi gratuiti per 
> ogni gruppo di persone: deve quindi imporre la limitazione che k non superi un certo intero N. Qual 
> è il valore più grande possibile di N?

**Topic:** [[topic_algebra|Algebra]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_disuguaglianze|Disuguaglianze classiche]], [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]]
**Area:** [[Algebra e Analisi]], [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 0020
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1FHlXv6XSZu8CigCMt0qnx7UwdUaiE9UP/view)


<div class="qlang-split" data-lang="en"></div>


*What is the greatest possible value of N?*

> The discount
>
> To launch a promotional campaign, a museum intends to give a discount of k% on the price of an entrance ticket to groups of k people who buy a combined ticket. It does not want the amount of the discount to exceed the equivalent of 4 free entrances for any group of people: it must therefore impose the restriction that k does not exceed a certain integer N. What is the greatest possible value of N?

**Topic:** [[topic_algebra|Algebra]], [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_disuguaglianze|Classical inequalities]], [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_modellizzazione|Modelling / translating the text]]
**Area:** [[Algebra e Analisi|Algebra and analysis]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Answer:** 0020



<span class="atom-split" id="q02" data-atom="q02" data-title="Quesito 2" data-tags="topic_geometria_piana,method_coordinate,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Quadrato della misura di BD (triangoli simili)*

![[src_kangourou_2020_junior_finale__prob2.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  \coordinate (A) at (0,0);
  \coordinate (B) at (4,0);
  \coordinate (C) at (3,2.5);
  \coordinate (D) at (1.5,1.25);
  \draw (A) -- (B) -- (C) -- cycle;
  \draw (B) -- (D);
  \node[below left] at (A) {$A$};
  \node[below right] at (B) {$B$};
  \node[above right] at (C) {$C$};
  \node[left] at (D) {$D$};
\end{tikzpicture}
\end{document}
```

> Il quadrato 
> Nel triangolo in figura D è il punto medio del lato AC, gli angoli 
>  e 
> 
>  sono uguali e il lato AB misura 12. Quanto vale il quadrato della 
> misura del segmento BD?

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_coordinate|Metodo delle coordinate]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]
**Risposta:** 0072
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1FHlXv6XSZu8CigCMt0qnx7UwdUaiE9UP/view)


<div class="qlang-split" data-lang="en"></div>


*What is the square of the length of BD?*

![[src_kangourou_2020_junior_finale__prob2.png]]

> The square
>
> In the triangle in the picture, D is the midpoint of side AC, the angles  and  are equal, and side AB measures 12. What is the square of the length of the segment BD?

**Topic:** [[topic_geometria_piana|Plane geometry]]
**Method:** [[method_coordinate|Coordinate method]]
**Skill:** [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]]
**Answer:** 0072



<span class="atom-split" id="q03" data-atom="q03" data-title="Quesito 3" data-tags="topic_combinatoria,topic_funzionali,method_cassetti,method_ricorsione,method_conteggio,skill_astrazione,skill_riconoscimento_pattern,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Minimo concorrenti (Fibonacci sequenze senza due 1)*

> I concorrenti 
> Una gara Kangourou consisteva di 12 domande numerate. Il rapporto inviato al responsabile ha 
> fornito queste due informazioni:  
> - ogni partecipante ha risposto a tutte le domande;  
> - nessun partecipante ha dato la risposta giusta a due domande consecutive.  
> Il responsabile, senza conoscere i dettagli ma conoscendo il numero dei partecipanti, ne deduce che 
> almeno due candidati hanno risposto allo stesso modo, cioè giusto alle stesse domande e sbagliato 
> alle stesse domande.  
> Al minimo, quanti concorrenti hanno partecipato alla gara?

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_funzionali|Equazioni funzionali / successioni]]
**Metodo:** [[method_cassetti|Principio dei cassetti]], [[method_ricorsione|Ricorsione]], [[method_conteggio|Conteggio combinatorio]]
**Abilita:** [[skill_astrazione|Astrazione / generalizzazione]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Algebra e Analisi]]
**Risposta:** 0378
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1FHlXv6XSZu8CigCMt0qnx7UwdUaiE9UP/view)


<div class="qlang-split" data-lang="en"></div>


*At least how many contestants took part?*

> The contestants
>
> A Kangourou contest consisted of 12 numbered questions. The report sent to the person in charge gave these two pieces of information:
>
> - every participant answered every question;
> - no participant gave the right answer to two consecutive questions.
>
> The person in charge, without knowing the details but knowing the number of participants, deduces that at least two candidates answered in the same way, that is, correctly on the same questions and wrongly on the same questions.
>
> At least how many contestants took part in the contest?

**Topic:** [[topic_combinatoria|Combinatorics]], [[topic_funzionali|Functional equations / sequences]]
**Metodo:** [[method_cassetti|Pigeonhole principle]], [[method_ricorsione|Recursion]], [[method_conteggio|Combinatorial counting]]
**Abilita:** [[skill_astrazione|Abstraction / generalisation]], [[skill_riconoscimento_pattern|Pattern recognition]], [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Algebra e Analisi|Algebra and analysis]]
**Answer:** 0378



<span class="atom-split" id="q04" data-atom="q04" data-title="Quesito 4" data-tags="topic_aritmetica,topic_algebra,method_congruenze,skill_manipolazione_algebrica,skill_modellizzazione"></span>

<div class="qlang-switch" data-default="it"></div>


*Numero della casa abbattuta (media 995,8)*

> La casa abbattuta 
> In una lunga strada della mia città le case erano numerate, senza saltare alcun numero, dalla prima 
> all’ultima. Un giorno una di queste case fu abbattuta. La media dei numeri rimanenti divenne allora 
> 995,8. Qual era il numero della casa abbattuta?

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_algebra|Algebra]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Algebra e Analisi]]
**Risposta:** 1394
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1FHlXv6XSZu8CigCMt0qnx7UwdUaiE9UP/view)


<div class="qlang-split" data-lang="en"></div>


*What was the number of the demolished house?*

> The demolished house
>
> On a long street in my town the houses were numbered, with no number skipped, from the first to the last. One day one of these houses was demolished. The mean of the remaining numbers then became 995,8. What was the number of the demolished house?

**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_algebra|Algebra]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_modellizzazione|Modelling / translating the text]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Algebra e Analisi|Algebra and analysis]]
**Answer:** 1394



<span class="atom-split" id="q05" data-atom="q05" data-title="Quesito 5" data-tags="topic_geometria_piana,method_coordinate,skill_stima,skill_ragionamento_geometrico,skill_riconoscimento_pattern,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Lunghezza del piu lungo tra CD e CE*

![[src_kangourou_2020_junior_finale__prob5.png]]

```tikz
\begin{document}
\begin{tikzpicture}
  \coordinate (B) at (0,4);
  \coordinate (C) at (0,0);
  \coordinate (A) at (5,0);
  \coordinate (D) at (10/3, 4/3);
  \coordinate (H) at (10/3, 0);
  \draw (B) -- (C) -- (A) -- (B);
  \draw (C) -- (D);
  \draw[dashed] (D) -- (H);
  \node[above left] at (B) {$B$};
  \node[below left] at (C) {$C$};
  \node[below right] at (A) {$A$};
  \node[right] at (D) {$D$};
  \node[below] at (H) {$H$};
\end{tikzpicture}
\end{document}
```

> Il più lungo  
> In un triangolo ABC la misura di AB è 123 quella di BC è 27 e quella di CA è 120. Considerate i due 
> punti D e E che ripartiscono il lato AB in tre segmenti di uguale lunghezza. Qual è la lunghezza del 
> più lungo tra i segmenti CD e CE? (Rispondete scrivendo l’intero più vicino).

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_coordinate|Metodo delle coordinate]]
**Abilita:** [[skill_stima|Stima e approssimazione]], [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Geometria]]
**Risposta:** 0081
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1FHlXv6XSZu8CigCMt0qnx7UwdUaiE9UP/view)


<div class="qlang-split" data-lang="en"></div>


*What is the length of the longer of CD and CE?*

![[src_kangourou_2020_junior_finale__prob5.png]]

> The longest
>
> In a triangle ABC the length of AB is 123, that of BC is 27 and that of CA is 120. Consider the two points D and E that divide side AB into three segments of equal length. What is the length of the longer of the segments CD and CE? (Answer with the nearest integer.)

**Topic:** [[topic_geometria_piana|Plane geometry]]
**Metodo:** [[method_coordinate|Coordinate method]]
**Abilita:** [[skill_stima|Estimation and approximation]], [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_riconoscimento_pattern|Pattern recognition]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Geometria|Geometry]]
**Answer:** 0081



<span class="atom-split" id="q06" data-atom="q06" data-title="Quesito 6" data-tags="topic_aritmetica,method_congruenze,skill_manipolazione_algebrica,skill_lettura_attenta"></span>

<div class="qlang-switch" data-default="it"></div>


*Anno di nascita dell'avo (sistema diofanteo)*

> Il mio avo 
> Il numero dell’anno di nascita di uno dei miei avi ha la seguente particolarità: è divisibile per 2, per 
> 3 se gli si toglie 1, per 5 se gli si toglie 2, per 7 se gli si toglie 3 e per 11 se gli si toglie 4. Qual è 
> l’anno di nascita del mio avo, sapendo che è stato sempre un buon cristiano?

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_lettura_attenta|Lettura attenta del testo]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 1522
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1FHlXv6XSZu8CigCMt0qnx7UwdUaiE9UP/view)


<div class="qlang-split" data-lang="en"></div>


*In what year was my ancestor born?*

> My ancestor
>
> The number of the year of birth of one of my ancestors has this peculiarity: it is divisible by 2; by 3 if 1 is subtracted from it; by 5 if 2 is subtracted; by 7 if 3 is subtracted; and by 11 if 4 is subtracted. What is the year of my ancestor's birth, given that he was always a good Christian?

**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_lettura_attenta|Careful reading of the text]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Answer:** 1522



<span class="atom-split" id="q07" data-atom="q07" data-title="Quesito 7" data-tags="topic_aritmetica,topic_funzionali,method_congruenze,method_conteggio,skill_riconoscimento_pattern,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Posizione della 90-esima coincidenza di cifra 5*

> Le coincidenze 
> Si considerino il numero (non intero) ottenuto dividendo 1990 per 19 e quello (anch’esso non intero) 
> ottenuto dividendo 1990 per 17, entrambi scritti in notazione decimale. Si immagini poi di incolonnare 
> i due numeri (con le due virgole in corrispondenza); se in una stessa posizione dopo la virgola entrambi 
> i numeri presentano la cifra 5 diciamo che c’è una “coincidenza”. Qual è la posizione, dopo la virgola, 
> della 90-sima coincidenza? Scrivete 0000 se la 90-esima coincidenza non si verifica. 
> A
> B
> C
> D

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_funzionali|Equazioni funzionali / successioni]]
**Metodo:** [[method_congruenze|Aritmetica modulare / congruenze]], [[method_conteggio|Conteggio combinatorio]]
**Abilita:** [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Algebra e Analisi]]
**Risposta:** 6471
**Fonte:** [apri PDF p.1](https://drive.google.com/file/d/1FHlXv6XSZu8CigCMt0qnx7UwdUaiE9UP/view)


<div class="qlang-split" data-lang="en"></div>


*What is the place, after the decimal point, of the 90th coincidence?*

> The coincidences
>
> Consider the number (not an integer) obtained by dividing 1990 by 19, and the number (also not an integer) obtained by dividing 1990 by 17, both written in decimal notation. Then imagine lining the two numbers up (with the two decimal points corresponding). If in the same place after the decimal point both numbers show the digit 5, we say there is a "coincidence". What is the place, after the decimal point, of the 90th coincidence? Write 0000 if the 90th coincidence does not occur.

**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_funzionali|Functional equations / sequences]]
**Metodo:** [[method_congruenze|Modular arithmetic / congruences]], [[method_conteggio|Combinatorial counting]]
**Abilita:** [[skill_riconoscimento_pattern|Pattern recognition]], [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Algebra e Analisi|Algebra and analysis]]
**Answer:** 6471



<span class="atom-split" id="q08" data-atom="q08" data-title="Quesito 8" data-tags="topic_geometria_piana,method_coordinate,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="it"></div>


*Area del quadrato con tre rette parallele*

![[src_kangourou_2020_junior_finale__prob8.png]]

> Tre parallele 
> È dato un quadrato ABCD. Tre rette a, b, c parallele fra loro passano rispettivamente per i vertici A, 
> B e C del quadrato. La distanza di a da b è 7, mentre la distanza di b da c è 9. Quanto misura l’area 
> del quadrato?

**Topic:** [[topic_geometria_piana|Geometria piana]]
**Metodo:** [[method_coordinate|Metodo delle coordinate]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Geometria]]
**Risposta:** 0130
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1FHlXv6XSZu8CigCMt0qnx7UwdUaiE9UP/view)


<div class="qlang-split" data-lang="en"></div>


*What is the area of the square?*

![[src_kangourou_2020_junior_finale__prob8.png]]

> Three parallels
>
> A square ABCD is given. Three lines a, b, c, parallel to one another, pass through the vertices A, B and C of the square respectively. The distance from a to b is 7, while the distance from b to c is 9. What is the area of the square?

**Topic:** [[topic_geometria_piana|Plane geometry]]
**Method:** [[method_coordinate|Coordinate method]]
**Skill:** [[skill_ragionamento_geometrico|Geometric reasoning]]
**Area:** [[Geometria|Geometry]]
**Answer:** 0130



<span class="atom-split" id="q09" data-atom="q09" data-title="Quesito 9" data-tags="topic_aritmetica,method_casework,method_fattorizzazione,skill_casework_accurato,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Somma interi n con d(n)×s(n)=96*

> Divisori 
> Per un intero positivo n denotiamo con d(n) il numero dei suoi divisori e con s(n) la loro somma (ad 
> esempio d(8) = 4 perché 8 ha 4 divisori (1, 2, 4, 8), mentre s(8) = 15). Determinare la somma di tutti 
> gli interi n tali che d(n) × s(n) = 96.

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_casework|Analisi per casi]], [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 0076
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1FHlXv6XSZu8CigCMt0qnx7UwdUaiE9UP/view)


<div class="qlang-split" data-lang="en"></div>


*What is the sum of all such integers n?*

> Divisors
>
> For a positive integer n, denote by d(n) the number of its divisors and by s(n) their sum (for example d(8) = 4, because 8 has 4 divisors (1, 2, 4, 8), while s(8) = 15). Find the sum of all integers n such that d(n) × s(n) = 96.

**Topic:** [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_casework|Case analysis]], [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Answer:** 0076



<span class="atom-split" id="q10" data-atom="q10" data-title="Quesito 10" data-tags="topic_aritmetica,topic_algebra,method_fattorizzazione,method_casework,skill_manipolazione_algebrica,skill_casework_accurato"></span>

<div class="qlang-switch" data-default="it"></div>


*Somma dei numeri flessibili AB*

> Numeri flessibili 
> Diciamo che un numero (intero positivo) AB di due cifre è flessibile se, quando viene sommato a 
> (A + B)2, cioè al quadrato della somma delle sue cifre, dà come risultato il numero BA. Quanto vale 
> la somma di tutti i numeri flessibili?

**Topic:** [[topic_aritmetica|Aritmetica / Teoria dei Numeri]], [[topic_algebra|Algebra]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]], [[method_casework|Analisi per casi]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_casework_accurato|Casework accurato]]
**Area:** [[Aritmetica e Teoria dei Numeri]], [[Algebra e Analisi]]
**Risposta:** 0027
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1FHlXv6XSZu8CigCMt0qnx7UwdUaiE9UP/view)


<div class="qlang-split" data-lang="en"></div>


*What is the sum of all the flexible numbers?*

> Flexible numbers
>
> We say that a (positive) two-digit number AB is flexible if, when it is added to (A + B)2, that is, to the square of the sum of its digits, the result is the number BA. What is the sum of all the flexible numbers?

**Topic:** [[topic_aritmetica|Arithmetic / Number theory]], [[topic_algebra|Algebra]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]], [[method_casework|Case analysis]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_casework_accurato|Careful case analysis]]
**Area:** [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]], [[Algebra e Analisi|Algebra and analysis]]
**Answer:** 0027



<span class="atom-split" id="q11" data-atom="q11" data-title="Quesito 11" data-tags="topic_combinatoria,topic_aritmetica,method_conteggio,method_grafi,skill_casework_accurato,skill_modellizzazione,skill_conteggio_sistematico"></span>

<div class="qlang-switch" data-default="it"></div>


*Somma somme estreme dei riordinamenti ammissibili primi*

> Primi riordinati 
> Considerate i 9 più piccoli numeri interi primi di due cifre (significative). Un loro riordinamento si 
> dice ammissibile se la differenza tra il maggiore e il minore di due suoi numeri consecutivi è una 
> potenza di 2. Per ogni riordinamento ammissibile, sommate il primo e l’ultimo numero del 
> riordinamento; sommate quindi tutte le somme così ottenute al variare di tutti i riordinamenti 
> ammissibili. Che valore ottenete?

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]], [[method_grafi|Teoria dei grafi]]
**Abilita:** [[skill_casework_accurato|Casework accurato]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_conteggio_sistematico|Conteggio sistematico]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 0220
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1FHlXv6XSZu8CigCMt0qnx7UwdUaiE9UP/view)


<div class="qlang-split" data-lang="en"></div>


*What value do you get?*

> Reordered primes
>
> Consider the 9 smallest two-digit prime integers (with both digits significant). A reordering of them is called admissible if the difference between the greater and the smaller of two consecutive numbers in it is a power of 2. For each admissible reordering, add the first number and the last number of the reordering; then add up all the sums thus obtained as the admissible reordering varies. What value do you get?

**Topic:** [[topic_combinatoria|Combinatorics]], [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_conteggio|Combinatorial counting]], [[method_grafi|Graph theory]]
**Abilita:** [[skill_casework_accurato|Careful case analysis]], [[skill_modellizzazione|Modelling / translating the text]], [[skill_conteggio_sistematico|Systematic counting]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Answer:** 0220



<span class="atom-split" id="q12" data-atom="q12" data-title="Quesito 12" data-tags="topic_algebra,topic_funzionali,method_fattorizzazione,skill_manipolazione_algebrica,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Somma seste potenze delle radici dell'equazione*

> Le radici 
> Considerate tutte le soluzioni dell’equazione x6 – 16x4 + 16x2 = 1 ed elevate alla sesta ciascuna di 
> esse. Sommate quindi i risultati così ottenuti. Quanto ottenete?

**Topic:** [[topic_algebra|Algebra]], [[topic_funzionali|Equazioni funzionali / successioni]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Algebra e Analisi]]
**Risposta:** 6662
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1FHlXv6XSZu8CigCMt0qnx7UwdUaiE9UP/view)


<div class="qlang-split" data-lang="en"></div>


*What do you get?*

> The roots
>
> Consider all the solutions of the equation $x^{6}-16x^{4}+16x^{2}=1$, and raise each of them to the sixth power. Then add up the results thus obtained. What do you get?

**Topic:** [[topic_algebra|Algebra]], [[topic_funzionali|Functional equations / sequences]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Algebra e Analisi|Algebra and analysis]]
**Answer:** 6662



<span class="atom-split" id="q13" data-atom="q13" data-title="Quesito 13" data-tags="topic_algebra,topic_aritmetica,method_fattorizzazione,method_congruenze,skill_manipolazione_algebrica,skill_modellizzazione,skill_riconoscimento_pattern"></span>

<div class="qlang-switch" data-default="it"></div>


*Quante volte ha vinto Martino in 7 giorni*

> Al casinò 
> Martino gioca in un casinò. Ha messo a punto un metodo che consiste nel giocare 5 volte di fila un 
> euro il primo giorno, 5 volte di fila 5 € il secondo giorno, 5 volte di fila 25 € il terzo giorno, 5 volte 
> di fila 125 € il quarto giorno e così via continuando a moltiplicare per 5 la posta fino al settimo giorno. 
> Se vince a un gioco, gli viene resa la puntata più 2 volte la puntata stessa mentre se perde, perde la 
> puntata. Nessun giorno l’ha visto sempre vincere e nessun giorno l’ha visto sempre perdere. Dopo 7 
> giorni di gioco Martino ha guadagnato 22.066 €. Quante volte ha vinto in questi 7 giorni?

**Topic:** [[topic_algebra|Algebra]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]], [[method_congruenze|Aritmetica modulare / congruenze]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]]
**Area:** [[Algebra e Analisi]], [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 0015
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1FHlXv6XSZu8CigCMt0qnx7UwdUaiE9UP/view)


<div class="qlang-split" data-lang="en"></div>


*How many times did he win in these seven days?*

> At the casino
>
> Martino is playing in a casino. He has devised a method: on the first day he plays 1 euro five times in a row, on the second day 5 € five times in a row, on the third day 25 € five times in a row, on the fourth day 125 € five times in a row, and so on, multiplying the stake by 5 up to the seventh day. If he wins a game, he is given back his stake plus twice the stake itself; if he loses, he loses the stake. No day saw him win every time, and no day saw him lose every time. After 7 days of play Martino has gained 22,066 €. How many times did he win in these 7 days?

**Topic:** [[topic_algebra|Algebra]], [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]], [[method_congruenze|Modular arithmetic / congruences]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_modellizzazione|Modelling / translating the text]], [[skill_riconoscimento_pattern|Pattern recognition]]
**Area:** [[Algebra e Analisi|Algebra and analysis]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Answer:** 0015



<span class="atom-split" id="q14" data-atom="q14" data-title="Quesito 14" data-tags="topic_combinatoria,topic_aritmetica,method_conteggio,skill_conteggio_sistematico,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Quante terne {a,b,c} con b media di a e c*

> La media 
> Sia S = {1, 2, 3, …, 100, 101} l’insieme dei primi centouno numeri naturali. Quante terne {a, b, c} 
> con a < c esistono in S tali che b = (a + c)/2?

**Topic:** [[topic_combinatoria|Combinatoria]], [[topic_aritmetica|Aritmetica / Teoria dei Numeri]]
**Metodo:** [[method_conteggio|Conteggio combinatorio]]
**Abilita:** [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Combinatoria, Logica e Probabilita]], [[Aritmetica e Teoria dei Numeri]]
**Risposta:** 2500
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1FHlXv6XSZu8CigCMt0qnx7UwdUaiE9UP/view)


<div class="qlang-split" data-lang="en"></div>


*How many such triples are there?*

> The mean
>
> Let S = {1, 2, 3, …, 100, 101} be the set of the first one hundred and one natural numbers. How many triples {a, b, c} with a < c are there in S such that b = (a + c)/2?

**Topic:** [[topic_combinatoria|Combinatorics]], [[topic_aritmetica|Arithmetic / Number theory]]
**Metodo:** [[method_conteggio|Combinatorial counting]]
**Abilita:** [[skill_conteggio_sistematico|Systematic counting]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]], [[Aritmetica e Teoria dei Numeri|Arithmetic and number theory]]
**Answer:** 2500



<span class="atom-split" id="q15" data-atom="q15" data-title="Quesito 15" data-tags="topic_geometria_solida,method_fattorizzazione,skill_ragionamento_geometrico,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="it"></div>


*Distanza del piano per volume 3/4 del cono*

![[src_kangourou_2020_junior_finale__prob15.png]]

> Il cappello 
> Ho costruito un cappello di carta a forma di cono circolare retto, 
> alto 32 cm. Ora rovescio la punta del cono al suo interno in modo 
> che il bordo superiore che rimane visibile sia ancora una 
> circonferenza (vedi figura). Quanti centimetri deve distare il 
> piano di questa circonferenza dal piano di base del cono se 
> voglio che il volume del solido compreso tra il piano di base e la 
> superficie del cappello rovesciato sia i 3/4 di quello del cono 
> originario? 
> 
>  
> Quesiti e soluzioni

**Topic:** [[topic_geometria_solida|Geometria solida]]
**Metodo:** [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_ragionamento_geometrico|Ragionamento geometrico]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Geometria]]
**Risposta:** 0016
**Fonte:** [apri PDF p.2](https://drive.google.com/file/d/1FHlXv6XSZu8CigCMt0qnx7UwdUaiE9UP/view)


<div class="qlang-split" data-lang="en"></div>


*How many centimetres from the base must that plane be?*

![[src_kangourou_2020_junior_finale__prob15.png]]

> The hat
>
> I have made a paper hat in the shape of a right circular cone, 32 cm high. I now push the tip of the cone inwards so that the upper rim that remains visible is still a circle (see the picture). How many centimetres must the plane of this circle be from the base plane of the cone if I want the volume of the solid between the base plane and the surface of the turned-in hat to be 3/4 of that of the original cone?

**Topic:** [[topic_geometria_solida|Solid geometry]]
**Metodo:** [[method_fattorizzazione|Factorisation / algebraic manipulation]]
**Abilita:** [[skill_ragionamento_geometrico|Geometric reasoning]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Geometria|Geometry]]
**Answer:** 0016
