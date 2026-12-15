---
title: Concours Général des Lycées 2021 — Matematica
tipo: gara
competition: Concours Général des Lycées 2021 — Matematica
family: concours_generale
year: '2021'
level: Concours Général
description: >-
  Concours Général des Lycées 2021 — Matematica: 4 quesiti (Francia). Argomenti
  principali: Combinatoria, Algebra, Disuguaglianze.
---
<div class="atom-reader" data-gara="Quesiti/src_cgen_2021"></div>



<span class="atom-split" id="q01" data-atom="q01" data-title="Quesito 1" data-tags="topic_algebra,topic_combinatoria,topic_disuguaglianze,method_estremalita,method_casework,method_disuguaglianze,skill_manipolazione_algebrica,skill_casework_accurato,skill_stima,skill_astrazione"></span>

<div class="qlang-switch" data-default="fr"></div>


*Suites définies par u_{n+1} = exp(u_n)/(n+1) : convergence vers 0 ou divergence vers +∞, ensembles E_0 et E_∞, un seuil δ, et une suite de logarithmes emboîtés c_ℓ.*

> **Problème 1 : Le début justifie la fin**
>
> Dans cet exercice, on considère l’ensemble, noté $\mathscr{S}$, des suites $(u_n)_{n\geqslant 0}$ à valeurs réelles et telles que
> $$u_{n+1}=\frac{\exp(u_n)}{n+1}$$
> pour tout entier $n\geqslant 0$.
>
> Pour tout nombre réel $x$, on note $u(x)$ la suite appartenant à $\mathscr{S}$ et dont le premier terme vaut $x$. On note également $u_n(x)$ le terme d’indice $n$ de cette suite. Ainsi, $u_0(x)=x$ et $u_1(x)=\exp(x)$.
>
> 1. Démontrer que toute suite appartenant à $\mathscr{S}$ est strictement positive à partir du rang $1$.
>
> 2. Soit $(u_n)_{n\geqslant 0}$ une suite appartenant à $\mathscr{S}$. Démontrer que, s’il existe un rang $N\geqslant 2$ pour lequel $u_N\leqslant 1$, alors $(u_n)_{n\geqslant 0}$ converge vers $0$.
>
> 3. Soit $(u_n)_{n\geqslant 0}$ une suite appartenant à $\mathscr{S}$. Démontrer que, si cette suite ne converge pas vers $0$, alors elle diverge vers $+\infty$.
>
> Ci-dessous, on note $E_0$ l’ensemble des réels $x$ pour lesquels la suite $u(x)$ converge vers $0$, et $E_\infty$ l’ensemble des réels $x$ pour lesquels $u(x)$ diverge vers $+\infty$.
>
> 4. Démontrer que $0\in E_0$.
>
> 5. a. Démontrer, pour tout entier $n\geqslant 0$, que la fonction $x\mapsto u_n(x)$ est strictement croissante sur $\mathbb{R}$.
>
> b. En déduire que, si $x$ est un élément de $E_0$, alors l’intervalle $]-\infty,x]$ est inclus dans $E_0$.
>
> 6. a. Démontrer que la fonction $x\mapsto\exp(x)-x(x+1)$ est strictement positive sur l’intervalle $[2,+\infty[$.
>
> b. Soit $(u_n)_{n\geqslant 0}$ une suite appartenant à $\mathscr{S}$. Démontrer que, s’il existe un rang $N\geqslant 1$ pour lequel $u_N\geqslant N+1$, alors $(u_n)_{n\geqslant 0}$ diverge vers $+\infty$.
>
> c. Démontrer que $1\in E_\infty$.
>
> 7. Démontrer que, si $x$ est un élément de $E_\infty$, alors l’intervalle $[x,+\infty[$ est inclus dans $E_\infty$.
>
> Nous allons maintenant démontrer qu’il existe un nombre réel $\delta$ tel que l’intervalle $]-\infty,\delta[$ est inclus dans $E_0$ et l’intervalle $[\delta,+\infty[$ est inclus dans $E_\infty$.
>
> 8. On définit deux suites $(a_n)_{n\geqslant 0}$ et $(b_n)_{n\geqslant 0}$ de la façon suivante.
>
> Tout d’abord, on pose $a_0=0$ et $b_0=1$.
>
> Puis, pour tout entier $n\geqslant 0$, on pose $a_{n+1}=(a_n+b_n)/2$ et $b_{n+1}=b_n$ si $(a_n+b_n)/2\in E_0$, et on pose $a_{n+1}=a_n$ et $b_{n+1}=(a_n+b_n)/2$ sinon.
>
> a. Démontrer que les suites $(a_n)_{n\geqslant 0}$ et $(b_n)_{n\geqslant 0}$ sont convergentes et ont même limite.
>
> b. Soit $\delta$ la limite commune aux suites $(a_n)_{n\geqslant 0}$ et $(b_n)_{n\geqslant 0}$. Démontrer que l’intervalle $]-\infty,\delta[$ est inclus dans $E_0$ et l’intervalle $]\delta,+\infty[$ est inclus dans $E_\infty$.
>
> 9. On pose $c_2=\ln(\ln(2))$, $c_3=\ln(\ln(2\ln(3)))$ et $c_4=\ln(\ln(2\ln(3\ln(4))))$, et plus généralement, pour tout entier $\ell\geqslant 2$,
> $$c_\ell=\ln(\ln(2\ln(3\ln(\cdots\ln((\ell-1)\ln(\ell))\ldots)))).$$
> Démontrer que, pour tout entier $\ell\geqslant 2$, le nombre réel $c_\ell$ appartient à $E_0$.
>
> 10. Démontrer que la suite $(c_\ell)_{\ell\geqslant 2}$ converge.
>
> 11. Démontrer que $\delta\in E_\infty$.

**Topic:** [[topic_algebra|Algèbre]], [[topic_combinatoria|Combinatoire]], [[topic_disuguaglianze|Inégalités]]
**Metodo:** [[method_estremalita|Extrémalité]], [[method_casework|Disjonction de cas]], [[method_disuguaglianze|Inégalités]]
**Abilita:** [[skill_manipolazione_algebrica|Manipulation algébrique]], [[skill_casework_accurato|Disjonction de cas soigneuse]], [[skill_stima|Estimation]], [[skill_astrazione|Abstraction]]
**Area:** [[Algebra e Analisi|Algèbre et analyse]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1mpuoT_Bn4czxgorxXLmkmdqsNnb4j2Av/view)


<div class="qlang-split" data-lang="it"></div>


*Successioni definite da u_{n+1} = exp(u_n)/(n+1): convergenza a 0 o divergenza a +∞, gli insiemi E_0 ed E_∞, una soglia δ, e una successione di logaritmi annidati c_ℓ.*

> **Problema 1: L’inizio giustifica la fine**
>
> In questo esercizio si considera l’insieme, indicato con $\mathscr{S}$, delle successioni $(u_n)_{n\geqslant 0}$ a valori reali tali che
> $$u_{n+1}=\frac{\exp(u_n)}{n+1}$$
> per ogni intero $n\geqslant 0$.
>
> Per ogni numero reale $x$, si indica con $u(x)$ la successione di $\mathscr{S}$ il cui primo termine vale $x$. Si indica anche con $u_n(x)$ il termine di indice $n$ di questa successione. Così $u_0(x)=x$ e $u_1(x)=\exp(x)$.
>
> 1. Dimostrare che ogni successione di $\mathscr{S}$ è strettamente positiva a partire dal rango $1$.
>
> 2. Sia $(u_n)_{n\geqslant 0}$ una successione di $\mathscr{S}$. Dimostrare che, se esiste un rango $N\geqslant 2$ per cui $u_N\leqslant 1$, allora $(u_n)_{n\geqslant 0}$ converge a $0$.
>
> 3. Sia $(u_n)_{n\geqslant 0}$ una successione di $\mathscr{S}$. Dimostrare che, se questa successione non converge a $0$, allora diverge a $+\infty$.
>
> Qui sotto si indica con $E_0$ l’insieme dei reali $x$ per cui la successione $u(x)$ converge a $0$, e con $E_\infty$ l’insieme dei reali $x$ per cui $u(x)$ diverge a $+\infty$.
>
> 4. Dimostrare che $0\in E_0$.
>
> 5. a. Dimostrare che, per ogni intero $n\geqslant 0$, la funzione $x\mapsto u_n(x)$ è strettamente crescente su $\mathbb{R}$.
>
> b. Dedurne che, se $x$ è un elemento di $E_0$, allora l’intervallo $]-\infty,x]$ è incluso in $E_0$.
>
> 6. a. Dimostrare che la funzione $x\mapsto\exp(x)-x(x+1)$ è strettamente positiva sull’intervallo $[2,+\infty[$.
>
> b. Sia $(u_n)_{n\geqslant 0}$ una successione di $\mathscr{S}$. Dimostrare che, se esiste un rango $N\geqslant 1$ per cui $u_N\geqslant N+1$, allora $(u_n)_{n\geqslant 0}$ diverge a $+\infty$.
>
> c. Dimostrare che $1\in E_\infty$.
>
> 7. Dimostrare che, se $x$ è un elemento di $E_\infty$, allora l’intervallo $[x,+\infty[$ è incluso in $E_\infty$.
>
> Dimostreremo ora che esiste un numero reale $\delta$ tale che l’intervallo $]-\infty,\delta[$ è incluso in $E_0$ e l’intervallo $[\delta,+\infty[$ è incluso in $E_\infty$.
>
> 8. Si definiscono due successioni $(a_n)_{n\geqslant 0}$ e $(b_n)_{n\geqslant 0}$ nel modo seguente.
>
> Anzitutto si pone $a_0=0$ e $b_0=1$.
>
> Poi, per ogni intero $n\geqslant 0$, si pone $a_{n+1}=(a_n+b_n)/2$ e $b_{n+1}=b_n$ se $(a_n+b_n)/2\in E_0$, e si pone $a_{n+1}=a_n$ e $b_{n+1}=(a_n+b_n)/2$ altrimenti.
>
> a. Dimostrare che le successioni $(a_n)_{n\geqslant 0}$ e $(b_n)_{n\geqslant 0}$ convergono e hanno lo stesso limite.
>
> b. Sia $\delta$ il limite comune delle successioni $(a_n)_{n\geqslant 0}$ e $(b_n)_{n\geqslant 0}$. Dimostrare che l’intervallo $]-\infty,\delta[$ è incluso in $E_0$ e l’intervallo $]\delta,+\infty[$ è incluso in $E_\infty$.
>
> 9. Si pone $c_2=\ln(\ln(2))$, $c_3=\ln(\ln(2\ln(3)))$ e $c_4=\ln(\ln(2\ln(3\ln(4))))$, e più in generale, per ogni intero $\ell\geqslant 2$,
> $$c_\ell=\ln(\ln(2\ln(3\ln(\cdots\ln((\ell-1)\ln(\ell))\ldots)))).$$
> Dimostrare che, per ogni intero $\ell\geqslant 2$, il numero reale $c_\ell$ appartiene a $E_0$.
>
> 10. Dimostrare che la successione $(c_\ell)_{\ell\geqslant 2}$ converge.
>
> 11. Dimostrare che $\delta\in E_\infty$.

**Topic:** [[topic_algebra|Algebra]], [[topic_combinatoria|Combinatoria]], [[topic_disuguaglianze|Disuguaglianze]]
**Metodo:** [[method_estremalita|Estremalità]], [[method_casework|Analisi per casi]], [[method_disuguaglianze|Disuguaglianze]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_casework_accurato|Analisi per casi accurata]], [[skill_stima|Stima]], [[skill_astrazione|Astrazione]]
**Area:** [[Algebra e Analisi]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1mpuoT_Bn4czxgorxXLmkmdqsNnb4j2Av/view)


<div class="qlang-split" data-lang="en"></div>


*Sequences defined by u_{n+1} = exp(u_n)/(n+1): convergence to 0 or divergence to +∞, the sets E_0 and E_∞, a threshold δ, and a sequence of nested logarithms c_ℓ.*

> **Problem 1: The beginning justifies the end**
>
> In this exercise one considers the set, denoted $\mathscr{S}$, of real sequences $(u_n)_{n\geqslant 0}$ such that
> $$u_{n+1}=\frac{\exp(u_n)}{n+1}$$
> for every integer $n\geqslant 0$.
>
> For every real number $x$, write $u(x)$ for the sequence in $\mathscr{S}$ whose first term equals $x$. Write also $u_n(x)$ for the term of index $n$ of this sequence. Thus $u_0(x)=x$ and $u_1(x)=\exp(x)$.
>
> 1. Show that every sequence in $\mathscr{S}$ is strictly positive from rank $1$ onward.
>
> 2. Let $(u_n)_{n\geqslant 0}$ be a sequence in $\mathscr{S}$. Show that if there exists a rank $N\geqslant 2$ for which $u_N\leqslant 1$, then $(u_n)_{n\geqslant 0}$ converges to $0$.
>
> 3. Let $(u_n)_{n\geqslant 0}$ be a sequence in $\mathscr{S}$. Show that if this sequence does not converge to $0$, then it diverges to $+\infty$.
>
> Below, write $E_0$ for the set of reals $x$ for which the sequence $u(x)$ converges to $0$, and $E_\infty$ for the set of reals $x$ for which $u(x)$ diverges to $+\infty$.
>
> 4. Show that $0\in E_0$.
>
> 5. a. Show that, for every integer $n\geqslant 0$, the function $x\mapsto u_n(x)$ is strictly increasing on $\mathbb{R}$.
>
> b. Deduce that if $x$ belongs to $E_0$, then the interval $]-\infty,x]$ is contained in $E_0$.
>
> 6. a. Show that the function $x\mapsto\exp(x)-x(x+1)$ is strictly positive on the interval $[2,+\infty[$.
>
> b. Let $(u_n)_{n\geqslant 0}$ be a sequence in $\mathscr{S}$. Show that if there exists a rank $N\geqslant 1$ for which $u_N\geqslant N+1$, then $(u_n)_{n\geqslant 0}$ diverges to $+\infty$.
>
> c. Show that $1\in E_\infty$.
>
> 7. Show that if $x$ belongs to $E_\infty$, then the interval $[x,+\infty[$ is contained in $E_\infty$.
>
> We shall now show that there exists a real number $\delta$ such that the interval $]-\infty,\delta[$ is contained in $E_0$ and the interval $[\delta,+\infty[$ is contained in $E_\infty$.
>
> 8. Two sequences $(a_n)_{n\geqslant 0}$ and $(b_n)_{n\geqslant 0}$ are defined as follows.
>
> First set $a_0=0$ and $b_0=1$.
>
> Then, for every integer $n\geqslant 0$, set $a_{n+1}=(a_n+b_n)/2$ and $b_{n+1}=b_n$ if $(a_n+b_n)/2\in E_0$, and set $a_{n+1}=a_n$ and $b_{n+1}=(a_n+b_n)/2$ otherwise.
>
> a. Show that the sequences $(a_n)_{n\geqslant 0}$ and $(b_n)_{n\geqslant 0}$ converge and have the same limit.
>
> b. Let $\delta$ be the common limit of $(a_n)_{n\geqslant 0}$ and $(b_n)_{n\geqslant 0}$. Show that the interval $]-\infty,\delta[$ is contained in $E_0$ and the interval $]\delta,+\infty[$ is contained in $E_\infty$.
>
> 9. Set $c_2=\ln(\ln(2))$, $c_3=\ln(\ln(2\ln(3)))$ and $c_4=\ln(\ln(2\ln(3\ln(4))))$, and more generally, for every integer $\ell\geqslant 2$,
> $$c_\ell=\ln(\ln(2\ln(3\ln(\cdots\ln((\ell-1)\ln(\ell))\ldots)))).$$
> Show that, for every integer $\ell\geqslant 2$, the real number $c_\ell$ belongs to $E_0$.
>
> 10. Show that the sequence $(c_\ell)_{\ell\geqslant 2}$ converges.
>
> 11. Show that $\delta\in E_\infty$.

**Topic:** [[topic_algebra|Algebra]], [[topic_combinatoria|Combinatorics]], [[topic_disuguaglianze|Inequalities]]
**Metodo:** [[method_estremalita|Extremality]], [[method_casework|Casework]], [[method_disuguaglianze|Inequalities]]
**Abilita:** [[skill_manipolazione_algebrica|Algebraic manipulation]], [[skill_casework_accurato|Careful casework]], [[skill_stima|Estimation]], [[skill_astrazione|Abstraction]]
**Area:** [[Algebra e Analisi|Algebra and analysis]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1mpuoT_Bn4czxgorxXLmkmdqsNnb4j2Av/view)



<span class="atom-split" id="q02" data-atom="q02" data-title="Quesito 2" data-tags="topic_probabilita,topic_combinatoria,method_casework,method_ricorsione,method_induzione,method_conteggio,method_simmetria,skill_modellizzazione,skill_casework_accurato,skill_conteggio_sistematico,skill_stima,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="fr"></div>


*La loi du milieu : dans un sac de 2n+1 boules numérotées de 0 à 2n, on tire trois boules et on ne remet que celle du milieu, jusqu’à une dernière boule D_n. Loi, symétrie, espérance, et résultat le plus probable.*

> **Problème 2 : La loi du milieu**
>
> Soit $n$ un entier naturel non nul. Dans un sac, on place $2n+1$ boules indiscernables au toucher et numérotées $0,1,2,\ldots,2n$. On vide alors progressivement le sac jusqu’à n’y laisser qu’une seule boule, selon le protocole suivant :
>
> - on tire trois boules simultanément ;
> - si les trois boules tirées ont pour numéros $a$, $b$ et $c$, avec $a<b<c$, on élimine les boules de numéros $a$ et $c$ et on replace dans le sac la boule de numéro $b$ ;
> - on recommence les opérations précédentes.
>
> Au bout de $n$ tirages, il ne reste plus qu’une seule boule, et on note $D_n$ son numéro. Pour tout entier $k$, on note $\mathbb{P}[D_n=k]$ la probabilité que la dernière boule restant dans le sac soit celle de numéro $k$.
>
> 2.1 Étude des petits cas
>
> 1. Déterminer la loi de la variable aléatoire $D_1$.
>
> 2. Déterminer la loi de la variable aléatoire $D_2$.
>
> 2.2 Valeurs extrêmes et symétrie
>
> 3. Déterminer la probabilité $\mathbb{P}[D_n=0]$.
>
> 4. Déterminer la probabilité $\mathbb{P}[D_n=1]$ en fonction de $n$.
>
> 5. Soit $i$ un entier tel que $0\leqslant i\leqslant 2n$. Pourquoi a-t-on $\mathbb{P}[D_n=i]=\mathbb{P}[D_n=2n-i]$ ?
>
> 6. Calculer l’espérance de la variable aléatoire $D_n$ en fonction de $n$.
>
> 2.3 Comportement limite
>
> Dans cette partie, on souhaite étudier la loi de $D_n$ lorsque $n$ tend vers $+\infty$. Afin de faciliter cette étude, on démontre tout d’abord un résultat préliminaire.
>
> 7. On considère la suite $(u_n)_{n\geqslant 0}$ définie par $u_0=1$ et par
> $$u_n=\frac{1}{2}\times\frac{3}{4}\times\frac{5}{6}\times\cdots\times\frac{2n-1}{2n}$$
> pour tout $n\geqslant 1$. Démontrer que $u_n\leqslant\dfrac{1}{\sqrt{3n+1}}$ pour tout $n\geqslant 0$.
>
> Il est maintenant temps d’étudier la loi de $D_n$ elle-même.
>
> 8. Déterminer, pour tout entier $j$ tel que $0\leqslant j\leqslant 2n$, la probabilité $p_j$ que la boule de numéro $j$ soit éliminée lors de la première sélection.
>
> 9. Démontrer que, si $n\geqslant 3$, alors $p_j\geqslant\dfrac{1}{2n}$ pour tout entier $j$ tel que $0\leqslant j\leqslant 2n$.
>
> 10. On note $M_n$ la plus grande des probabilités $\mathbb{P}[D_n=j]$ lorsque $0\leqslant j\leqslant 2n$. Démontrer que $M_n$ tend vers $0$ lorsque $n$ tend vers $+\infty$.
>
> 2.4 Résultat le plus probable
>
> On rappelle que, pour deux événements $A$ et $B$, on note $A\setminus B$ l’événement selon lequel $A$ est réalisé, mais pas $B$. En outre, si $\mathbb{P}[B]\neq 0$, on note $\mathbb{P}_B[A]$ la probabilité conditionnelle de $A$ sachant $B$.
>
> On souhaite ici démontrer, pour tout entier $n\geqslant 1$, que $\mathbb{P}[D_n=n]=M_n$. Dans ce but, on va démontrer la propriété $\mathscr{P}_n$ suivante :
>
> Pour tout entier $k$ tel que $0\leqslant k\leqslant n-1$, on a $\mathbb{P}[D_n=k]\leqslant\mathbb{P}[D_n=k+1]$.
>
> 11. Démontrer que, si $\mathscr{P}_n$ est vraie, alors $\mathbb{P}[D_n=n]=M_n$.
>
> 12. Démontrer $\mathscr{P}_1$.
>
> On suppose maintenant que l’on dispose d’un entier $n\geqslant 2$ tel que $\mathscr{P}_{n-1}$ est vraie et d’un entier $k$ tel que $0\leqslant k\leqslant n-1$.
>
> 13. Pour tout entier $\ell$ compris entre $0$ et $2n$, distinct de $k$ et de $k+1$, on note $X_\ell$ l’événement selon lequel les trois boules de numéros $k$, $k+1$ et $\ell$ sont choisies dès la première sélection.
>
> a. Pourquoi, si $\ell>k+1$, a-t-on $\mathbb{P}_{X_\ell}[D_n=k]=0$ et $\mathbb{P}_{X_\ell}[D_n=k+1]=\mathbb{P}[D_{n-1}=k]$ ?
>
> b. Donner des résultats analogues sur $\mathbb{P}_{X_\ell}[D_n=k]$ et $\mathbb{P}_{X_\ell}[D_n=k+1]$ lorsque $\ell<k$.
>
> c. On note maintenant $X$ l’événement selon lequel les deux boules de numéros $k$ et $k+1$ sont choisies dès la première sélection. Démontrer que $\mathbb{P}_X[D_n=k]\leqslant\mathbb{P}_X[D_n=k+1]$.
>
> 14. Soit $Y$ l’événement selon lequel l’une des boules de numéros $k$ et $k+1$ est éliminée lors de la première sélection.
>
> a. Démontrer que $\mathbb{P}_{Y\setminus X}[D_n=k]=\mathbb{P}_{Y\setminus X}[D_n=k+1]$.
>
> b. En déduire que $\mathbb{P}_Y[D_n=k]\leqslant\mathbb{P}_Y[D_n=k+1]$.
>
> 15. Soient $a$, $b$ et $c$ les numéros des trois boules choisies lors de la première sélection, avec $a<b<c$.
>
> a. Soit $G$ l’événement selon lequel $c<k$. Démontrer que $\mathbb{P}_G[D_n=k]\leqslant\mathbb{P}_G[D_n=k+1]$.
>
> b. Soit $H$ l’événement selon lequel $a<k$ et $k+1<c$. Démontrer que $\mathbb{P}_H[D_n=k]\leqslant\mathbb{P}_H[D_n=k+1]$.
>
> c. Soit $I$ l’événement selon lequel $k+1<a$. Démontrer que, si $k\leqslant n-2$, alors $\mathbb{P}_I[D_n=k]\leqslant\mathbb{P}_I[D_n=k+1]$.
>
> 16. Démontrer que, si $k\leqslant n-2$, alors $\mathbb{P}[D_n=k]\leqslant\mathbb{P}[D_n=k+1]$.
>
> 17. Démontrer $\mathscr{P}_n$.

**Topic:** [[topic_probabilita|Probabilités]], [[topic_combinatoria|Combinatoire]]
**Metodo:** [[method_casework|Disjonction de cas]], [[method_ricorsione|Récurrence]], [[method_induzione|Récurrence]], [[method_conteggio|Dénombrement]], [[method_simmetria|Symétrie]]
**Abilita:** [[skill_modellizzazione|Modélisation]], [[skill_casework_accurato|Disjonction de cas soigneuse]], [[skill_conteggio_sistematico|Dénombrement systématique]], [[skill_stima|Estimation]], [[skill_manipolazione_algebrica|Manipulation algébrique]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatoire, logique et probabilités]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1mpuoT_Bn4czxgorxXLmkmdqsNnb4j2Av/view)


<div class="qlang-split" data-lang="it"></div>


*La legge del mezzo: un sacchetto di 2n+1 palline numerate da 0 a 2n; se ne estraggono tre e si rimette solo quella di mezzo, fino a una pallina D_n.*

> **Problema 2: La legge del mezzo**
>
> Sia $n$ un intero naturale non nullo. In un sacchetto si pongono $2n+1$ palline, indistinguibili al tatto e numerate $0,1,2,\ldots,2n$. Si svuota poi il sacchetto a poco a poco fino a lasciarvi una sola pallina, secondo il protocollo seguente:
>
> - si estraggono tre palline contemporaneamente;
> - se le tre palline estratte hanno numeri $a$, $b$ e $c$, con $a<b<c$, si eliminano le palline di numeri $a$ e $c$ e si rimette nel sacchetto la pallina di numero $b$;
> - si ripetono le operazioni precedenti.
>
> Dopo $n$ estrazioni resta una sola pallina, e si indica con $D_n$ il suo numero. Per ogni intero $k$, $\mathbb{P}[D_n=k]$ indica la probabilità che l’ultima pallina rimasta nel sacchetto sia quella di numero $k$.
>
> 2.1 Studio dei casi piccoli
>
> 1. Determinare la legge della variabile aleatoria $D_1$.
>
> 2. Determinare la legge della variabile aleatoria $D_2$.
>
> 2.2 Valori estremi e simmetria
>
> 3. Determinare la probabilità $\mathbb{P}[D_n=0]$.
>
> 4. Determinare la probabilità $\mathbb{P}[D_n=1]$ in funzione di $n$.
>
> 5. Sia $i$ un intero tale che $0\leqslant i\leqslant 2n$. Perché si ha $\mathbb{P}[D_n=i]=\mathbb{P}[D_n=2n-i]$?
>
> 6. Calcolare il valor medio della variabile aleatoria $D_n$ in funzione di $n$.
>
> 2.3 Comportamento limite
>
> In questa parte si vuole studiare la legge di $D_n$ quando $n$ tende a $+\infty$. Per facilitare lo studio si dimostra prima un risultato preliminare.
>
> 7. Si considera la successione $(u_n)_{n\geqslant 0}$ definita da $u_0=1$ e da
> $$u_n=\frac{1}{2}\times\frac{3}{4}\times\frac{5}{6}\times\cdots\times\frac{2n-1}{2n}$$
> per ogni $n\geqslant 1$. Dimostrare che $u_n\leqslant\dfrac{1}{\sqrt{3n+1}}$ per ogni $n\geqslant 0$.
>
> È ora il momento di studiare la legge di $D_n$ stessa.
>
> 8. Determinare, per ogni intero $j$ tale che $0\leqslant j\leqslant 2n$, la probabilità $p_j$ che la pallina di numero $j$ sia eliminata alla prima selezione.
>
> 9. Dimostrare che, se $n\geqslant 3$, allora $p_j\geqslant\dfrac{1}{2n}$ per ogni intero $j$ tale che $0\leqslant j\leqslant 2n$.
>
> 10. Si indica con $M_n$ la più grande delle probabilità $\mathbb{P}[D_n=j]$ quando $0\leqslant j\leqslant 2n$. Dimostrare che $M_n$ tende a $0$ quando $n$ tende a $+\infty$.
>
> 2.4 Il risultato più probabile
>
> Si ricorda che, per due eventi $A$ e $B$, $A\setminus B$ indica l’evento secondo cui $A$ si realizza, ma non $B$. Inoltre, se $\mathbb{P}[B]\neq 0$, $\mathbb{P}_B[A]$ indica la probabilità condizionata di $A$ sapendo $B$.
>
> Si vuole dimostrare, per ogni intero $n\geqslant 1$, che $\mathbb{P}[D_n=n]=M_n$. A questo scopo si dimostrerà la proprietà $\mathscr{P}_n$ seguente:
>
> Per ogni intero $k$ tale che $0\leqslant k\leqslant n-1$, si ha $\mathbb{P}[D_n=k]\leqslant\mathbb{P}[D_n=k+1]$.
>
> 11. Dimostrare che, se $\mathscr{P}_n$ è vera, allora $\mathbb{P}[D_n=n]=M_n$.
>
> 12. Dimostrare $\mathscr{P}_1$.
>
> Si suppone ora di disporre di un intero $n\geqslant 2$ tale che $\mathscr{P}_{n-1}$ sia vera, e di un intero $k$ tale che $0\leqslant k\leqslant n-1$.
>
> 13. Per ogni intero $\ell$ compreso tra $0$ e $2n$, distinto da $k$ e da $k+1$, si indica con $X_\ell$ l’evento secondo cui le tre palline di numeri $k$, $k+1$ e $\ell$ sono scelte alla prima selezione.
>
> a. Perché, se $\ell>k+1$, si ha $\mathbb{P}_{X_\ell}[D_n=k]=0$ e $\mathbb{P}_{X_\ell}[D_n=k+1]=\mathbb{P}[D_{n-1}=k]$?
>
> b. Dare risultati analoghi su $\mathbb{P}_{X_\ell}[D_n=k]$ e $\mathbb{P}_{X_\ell}[D_n=k+1]$ quando $\ell<k$.
>
> c. Si indica ora con $X$ l’evento secondo cui le due palline di numeri $k$ e $k+1$ sono scelte alla prima selezione. Dimostrare che $\mathbb{P}_X[D_n=k]\leqslant\mathbb{P}_X[D_n=k+1]$.
>
> 14. Sia $Y$ l’evento secondo cui una delle palline di numeri $k$ e $k+1$ è eliminata alla prima selezione.
>
> a. Dimostrare che $\mathbb{P}_{Y\setminus X}[D_n=k]=\mathbb{P}_{Y\setminus X}[D_n=k+1]$.
>
> b. Dedurne che $\mathbb{P}_Y[D_n=k]\leqslant\mathbb{P}_Y[D_n=k+1]$.
>
> 15. Siano $a$, $b$ e $c$ i numeri delle tre palline scelte alla prima selezione, con $a<b<c$.
>
> a. Sia $G$ l’evento secondo cui $c<k$. Dimostrare che $\mathbb{P}_G[D_n=k]\leqslant\mathbb{P}_G[D_n=k+1]$.
>
> b. Sia $H$ l’evento secondo cui $a<k$ e $k+1<c$. Dimostrare che $\mathbb{P}_H[D_n=k]\leqslant\mathbb{P}_H[D_n=k+1]$.
>
> c. Sia $I$ l’evento secondo cui $k+1<a$. Dimostrare che, se $k\leqslant n-2$, allora $\mathbb{P}_I[D_n=k]\leqslant\mathbb{P}_I[D_n=k+1]$.
>
> 16. Dimostrare che, se $k\leqslant n-2$, allora $\mathbb{P}[D_n=k]\leqslant\mathbb{P}[D_n=k+1]$.
>
> 17. Dimostrare $\mathscr{P}_n$.

**Topic:** [[topic_probabilita|Probabilità]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_casework|Analisi per casi]], [[method_ricorsione|Ricorsione]], [[method_induzione|Induzione]], [[method_conteggio|Conteggio]], [[method_simmetria|Simmetria]]
**Abilita:** [[skill_modellizzazione|Modellizzazione]], [[skill_casework_accurato|Analisi per casi accurata]], [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_stima|Stima]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1mpuoT_Bn4czxgorxXLmkmdqsNnb4j2Av/view)


<div class="qlang-split" data-lang="en"></div>


*The law of the middle: a bag of 2n+1 balls numbered from 0 to 2n; three balls are drawn and only the middle one is put back, until one ball D_n remains.*

> **Problem 2: The law of the middle**
>
> Let $n$ be a nonzero natural number. In a bag one places $2n+1$ balls, indistinguishable by touch and numbered $0,1,2,\ldots,2n$. The bag is then emptied gradually until a single ball remains, by the following protocol:
>
> - three balls are drawn at once;
> - if the three balls drawn have numbers $a$, $b$ and $c$, with $a<b<c$, the balls numbered $a$ and $c$ are eliminated and the ball numbered $b$ is put back in the bag;
> - the previous operations are repeated.
>
> After $n$ draws, only one ball remains, and $D_n$ denotes its number. For every integer $k$, $\mathbb{P}[D_n=k]$ denotes the probability that the last ball left in the bag is the one numbered $k$.
>
> 2.1 Small cases
>
> 1. Determine the law of the random variable $D_1$.
>
> 2. Determine the law of the random variable $D_2$.
>
> 2.2 Extreme values and symmetry
>
> 3. Determine the probability $\mathbb{P}[D_n=0]$.
>
> 4. Determine the probability $\mathbb{P}[D_n=1]$ as a function of $n$.
>
> 5. Let $i$ be an integer such that $0\leqslant i\leqslant 2n$. Why does one have $\mathbb{P}[D_n=i]=\mathbb{P}[D_n=2n-i]$?
>
> 6. Compute the expectation of the random variable $D_n$ as a function of $n$.
>
> 2.3 Limiting behaviour
>
> In this part one wishes to study the law of $D_n$ as $n$ tends to $+\infty$. To make the study easier, a preliminary result is proved first.
>
> 7. Consider the sequence $(u_n)_{n\geqslant 0}$ defined by $u_0=1$ and by
> $$u_n=\frac{1}{2}\times\frac{3}{4}\times\frac{5}{6}\times\cdots\times\frac{2n-1}{2n}$$
> for every $n\geqslant 1$. Show that $u_n\leqslant\dfrac{1}{\sqrt{3n+1}}$ for every $n\geqslant 0$.
>
> It is now time to study the law of $D_n$ itself.
>
> 8. Determine, for every integer $j$ such that $0\leqslant j\leqslant 2n$, the probability $p_j$ that the ball numbered $j$ is eliminated at the first selection.
>
> 9. Show that if $n\geqslant 3$, then $p_j\geqslant\dfrac{1}{2n}$ for every integer $j$ such that $0\leqslant j\leqslant 2n$.
>
> 10. Write $M_n$ for the largest of the probabilities $\mathbb{P}[D_n=j]$ when $0\leqslant j\leqslant 2n$. Show that $M_n$ tends to $0$ as $n$ tends to $+\infty$.
>
> 2.4 The most probable result
>
> Recall that, for two events $A$ and $B$, $A\setminus B$ denotes the event that $A$ occurs but not $B$. Moreover, if $\mathbb{P}[B]\neq 0$, $\mathbb{P}_B[A]$ denotes the conditional probability of $A$ given $B$.
>
> One wishes to show, for every integer $n\geqslant 1$, that $\mathbb{P}[D_n=n]=M_n$. To that end one will prove the following property $\mathscr{P}_n$:
>
> For every integer $k$ such that $0\leqslant k\leqslant n-1$, one has $\mathbb{P}[D_n=k]\leqslant\mathbb{P}[D_n=k+1]$.
>
> 11. Show that if $\mathscr{P}_n$ is true, then $\mathbb{P}[D_n=n]=M_n$.
>
> 12. Prove $\mathscr{P}_1$.
>
> Assume now that one has an integer $n\geqslant 2$ such that $\mathscr{P}_{n-1}$ is true, and an integer $k$ such that $0\leqslant k\leqslant n-1$.
>
> 13. For every integer $\ell$ between $0$ and $2n$, distinct from $k$ and from $k+1$, write $X_\ell$ for the event that the three balls numbered $k$, $k+1$ and $\ell$ are chosen at the first selection.
>
> a. Why, if $\ell>k+1$, does one have $\mathbb{P}_{X_\ell}[D_n=k]=0$ and $\mathbb{P}_{X_\ell}[D_n=k+1]=\mathbb{P}[D_{n-1}=k]$?
>
> b. Give analogous results for $\mathbb{P}_{X_\ell}[D_n=k]$ and $\mathbb{P}_{X_\ell}[D_n=k+1]$ when $\ell<k$.
>
> c. Write now $X$ for the event that the two balls numbered $k$ and $k+1$ are chosen at the first selection. Show that $\mathbb{P}_X[D_n=k]\leqslant\mathbb{P}_X[D_n=k+1]$.
>
> 14. Let $Y$ be the event that one of the balls numbered $k$ and $k+1$ is eliminated at the first selection.
>
> a. Show that $\mathbb{P}_{Y\setminus X}[D_n=k]=\mathbb{P}_{Y\setminus X}[D_n=k+1]$.
>
> b. Deduce that $\mathbb{P}_Y[D_n=k]\leqslant\mathbb{P}_Y[D_n=k+1]$.
>
> 15. Let $a$, $b$ and $c$ be the numbers of the three balls chosen at the first selection, with $a<b<c$.
>
> a. Let $G$ be the event that $c<k$. Show that $\mathbb{P}_G[D_n=k]\leqslant\mathbb{P}_G[D_n=k+1]$.
>
> b. Let $H$ be the event that $a<k$ and $k+1<c$. Show that $\mathbb{P}_H[D_n=k]\leqslant\mathbb{P}_H[D_n=k+1]$.
>
> c. Let $I$ be the event that $k+1<a$. Show that if $k\leqslant n-2$, then $\mathbb{P}_I[D_n=k]\leqslant\mathbb{P}_I[D_n=k+1]$.
>
> 16. Show that if $k\leqslant n-2$, then $\mathbb{P}[D_n=k]\leqslant\mathbb{P}[D_n=k+1]$.
>
> 17. Prove $\mathscr{P}_n$.

**Topic:** [[topic_probabilita|Probability]], [[topic_combinatoria|Combinatorics]]
**Metodo:** [[method_casework|Casework]], [[method_ricorsione|Recursion]], [[method_induzione|Induction]], [[method_conteggio|Counting]], [[method_simmetria|Symmetry]]
**Abilita:** [[skill_modellizzazione|Modelling]], [[skill_casework_accurato|Careful casework]], [[skill_conteggio_sistematico|Systematic counting]], [[skill_stima|Estimation]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Combinatoria, Logica e Probabilita]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1mpuoT_Bn4czxgorxXLmkmdqsNnb4j2Av/view)



<span class="atom-split" id="q03" data-atom="q03" data-title="Quesito 3" data-tags="topic_probabilita,topic_combinatoria,method_casework,method_ricorsione,method_induzione,method_conteggio,method_simmetria,skill_modellizzazione,skill_casework_accurato,skill_conteggio_sistematico,skill_stima,skill_manipolazione_algebrica"></span>

<div class="qlang-switch" data-default="fr"></div>


*La loi du milieu, questions 1 à 17 : boules numérotées de 0 à 2n, on ne remet que celle du milieu ; loi de D_n, symétrie, espérance, et résultat le plus probable.*

> Problème 2 : La loi du milieu
>
> Soit $n$ un entier naturel non nul. Dans un sac, on place $2n+1$ boules indiscernables au toucher et numérotées $0,1,2,\ldots,2n$. On vide alors progressivement le sac jusqu’à n’y laisser qu’une seule boule, selon le protocole suivant :
>
> - on tire trois boules simultanément ;
> - si les trois boules tirées ont pour numéros $a$, $b$ et $c$, avec $a<b<c$, on élimine les boules de numéros $a$ et $c$ et on replace dans le sac la boule de numéro $b$ ;
> - on recommence les opérations précédentes.
>
> Au bout de $n$ tirages, il ne reste plus qu’une seule boule, et on note $D_n$ son numéro. Pour tout entier $k$, on note $\mathbb{P}[D_n=k]$ la probabilité que la dernière boule restant dans le sac soit celle de numéro $k$.
>
> 2.1 Étude des petits cas
>
> 1. Déterminer la loi de la variable aléatoire $D_1$.
>
> 2. Déterminer la loi de la variable aléatoire $D_2$.
>
> 2.2 Valeurs extrêmes et symétrie
>
> 3. Déterminer la probabilité $\mathbb{P}[D_n=0]$.
>
> 4. Déterminer la probabilité $\mathbb{P}[D_n=1]$ en fonction de $n$.
>
> 5. Soit $i$ un entier tel que $0\leqslant i\leqslant 2n$. Pourquoi a-t-on $\mathbb{P}[D_n=i]=\mathbb{P}[D_n=2n-i]$ ?
>
> 6. Calculer l’espérance de la variable aléatoire $D_n$ en fonction de $n$.
>
> 2.3 Comportement limite
>
> Dans cette partie, on souhaite étudier la loi de $D_n$ lorsque $n$ tend vers $+\infty$. Afin de faciliter cette étude, on démontre tout d’abord un résultat préliminaire.
>
> 7. On considère la suite $(u_n)_{n\geqslant 0}$ définie par $u_0=1$ et par
> $$u_n=\frac{1\times 3\times 5\times\cdots\times(2n-1)}{2\times 4\times 6\times\cdots\times 2n}$$
> pour tout $n\geqslant 1$. Démontrer que $u_n\leqslant\dfrac{1}{\sqrt{3n+1}}$ pour tout $n\geqslant 0$.
>
> Il est maintenant temps d’étudier la loi de $D_n$ elle-même.
>
> 8. Déterminer, pour tout entier $j$ tel que $0\leqslant j\leqslant 2n$, la probabilité $p_j$ que la boule de numéro $j$ soit éliminée lors de la première sélection.
>
> 9. Démontrer que, si $n\geqslant 3$, alors $p_j\geqslant\dfrac{1}{2n}$ pour tout entier $j$ tel que $0\leqslant j\leqslant 2n$.
>
> 10. On note $M_n$ la plus grande des probabilités $\mathbb{P}[D_n=j]$ lorsque $0\leqslant j\leqslant 2n$. Démontrer que $M_n$ tend vers $0$ lorsque $n$ tend vers $+\infty$.
>
> 2.4 Résultat le plus probable
>
> On rappelle que, pour deux événements $A$ et $B$, on note $A\setminus B$ l’événement selon lequel $A$ est réalisé, mais pas $B$. En outre, si $\mathbb{P}[B]\neq 0$, on note $\mathbb{P}_B[A]$ la probabilité conditionnelle de $A$ sachant $B$.
>
> On souhaite ici démontrer, pour tout entier $n\geqslant 1$, que $\mathbb{P}[D_n=n]=M_n$. Dans ce but, on va démontrer la propriété $\mathscr{P}_n$ suivante :
>
> Pour tout entier $k$ tel que $0\leqslant k\leqslant n-1$, on a $\mathbb{P}[D_n=k]\leqslant\mathbb{P}[D_n=k+1]$.
>
> 11. Démontrer que, si $\mathscr{P}_n$ est vraie, alors $\mathbb{P}[D_n=n]=M_n$.
>
> 12. Démontrer $\mathscr{P}_1$.
>
> On suppose maintenant que l’on dispose d’un entier $n\geqslant 2$ tel que $\mathscr{P}_{n-1}$ est vraie et d’un entier $k$ tel que $0\leqslant k\leqslant n-1$.
>
> 13. Pour tout entier $\ell$ compris entre $0$ et $2n$, distinct de $k$ et de $k+1$, on note $X_\ell$ l’événement selon lequel les trois boules de numéros $k$, $k+1$ et $\ell$ sont choisies dès la première sélection.
>
>     a. Pourquoi, si $\ell>k+1$, a-t-on $\mathbb{P}_{X_\ell}[D_n=k]=0$ et $\mathbb{P}_{X_\ell}[D_n=k+1]=\mathbb{P}[D_{n-1}=k]$ ?
>
>     b. Donner des résultats analogues sur $\mathbb{P}_{X_\ell}[D_n=k]$ et $\mathbb{P}_{X_\ell}[D_n=k+1]$ lorsque $\ell<k$.
>
>     c. On note maintenant $X$ l’événement selon lequel les deux boules de numéros $k$ et $k+1$ sont choisies dès la première sélection. Démontrer que $\mathbb{P}_X[D_n=k]\leqslant\mathbb{P}_X[D_n=k+1]$.
>
> 14. Soit $Y$ l’événement selon lequel l’une des boules de numéros $k$ et $k+1$ est éliminée lors de la première sélection.
>
>     a. Démontrer que $\mathbb{P}_{Y\setminus X}[D_n=k]=\mathbb{P}_{Y\setminus X}[D_n=k+1]$.
>
>     b. En déduire que $\mathbb{P}_Y[D_n=k]\leqslant\mathbb{P}_Y[D_n=k+1]$.
>
> 15. Soient $a$, $b$ et $c$ les numéros des trois boules choisies lors de la première sélection, avec $a<b<c$.
>
>     a. Soit $G$ l’événement selon lequel $c<k$. Démontrer que $\mathbb{P}_G[D_n=k]\leqslant\mathbb{P}_G[D_n=k+1]$.
>
>     b. Soit $H$ l’événement selon lequel $a<k$ et $k+1<c$. Démontrer que $\mathbb{P}_H[D_n=k]\leqslant\mathbb{P}_H[D_n=k+1]$.
>
>     c. Soit $I$ l’événement selon lequel $k+1<a$. Démontrer que, si $k\leqslant n-2$, alors $\mathbb{P}_I[D_n=k]\leqslant\mathbb{P}_I[D_n=k+1]$.
>
> 16. Démontrer que, si $k\leqslant n-2$, alors $\mathbb{P}[D_n=k]\leqslant\mathbb{P}[D_n=k+1]$.
>
> 17. Démontrer $\mathscr{P}_n$.

**Topic:** [[topic_probabilita|Probabilità]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_casework|Casework]], [[method_ricorsione|Ricorsione]], [[method_induzione|Induzione]], [[method_conteggio|Conteggio]], [[method_simmetria|Simmetria]]
**Abilita:** [[skill_modellizzazione|Modellizzazione]], [[skill_casework_accurato|Casework accurato]], [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_stima|Stima]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1mpuoT_Bn4czxgorxXLmkmdqsNnb4j2Av/view)

> [!warning] Estratto/tradotto da verificare con la fonte.


<div class="qlang-split" data-lang="it"></div>

*Problema di probabilità sul numero D_n di palline eliminate o rimaste: probabilità p_j che la pallina j sia eliminata alla prima estrazione e probabilità massime o minime collegate.*
> **Problema 2: La legge del mezzo**
>
> Sia $n$ un intero naturale non nullo. In un sacchetto si pongono $2n+1$ palline, indistinguibili al tatto e numerate $0,1,2,\ldots,2n$. Si svuota poi il sacchetto a poco a poco fino a lasciarvi una sola pallina, secondo il protocollo seguente:
>
> - si estraggono tre palline contemporaneamente;
> - se le tre palline estratte hanno numeri $a$, $b$ e $c$, con $a<b<c$, si eliminano le palline di numeri $a$ e $c$ e si rimette nel sacchetto la pallina di numero $b$;
> - si ripetono le operazioni precedenti.
>
> Dopo $n$ estrazioni resta una sola pallina, e si indica con $D_n$ il suo numero. Per ogni intero $k$, $\mathbb{P}[D_n=k]$ indica la probabilità che l’ultima pallina rimasta nel sacchetto sia quella di numero $k$.
>
> 2.1 Studio dei casi piccoli
>
> 1. Determinare la legge della variabile aleatoria $D_1$.
>
> 2. Determinare la legge della variabile aleatoria $D_2$.
>
> 2.2 Valori estremi e simmetria
>
> 3. Determinare la probabilità $\mathbb{P}[D_n=0]$.
>
> 4. Determinare la probabilità $\mathbb{P}[D_n=1]$ in funzione di $n$.
>
> 5. Sia $i$ un intero tale che $0\leqslant i\leqslant 2n$. Perché si ha $\mathbb{P}[D_n=i]=\mathbb{P}[D_n=2n-i]$?
>
> 6. Calcolare il valor medio della variabile aleatoria $D_n$ in funzione di $n$.
>
> 2.3 Comportamento limite
>
> In questa parte si vuole studiare la legge di $D_n$ quando $n$ tende a $+\infty$. Per facilitare lo studio si dimostra prima un risultato preliminare.
>
> 7. Si considera la successione $(u_n)_{n\geqslant 0}$ definita da $u_0=1$ e da
> $$u_n=\frac{1}{2}\times\frac{3}{4}\times\frac{5}{6}\times\cdots\times\frac{2n-1}{2n}$$
> per ogni $n\geqslant 1$. Dimostrare che $u_n\leqslant\dfrac{1}{\sqrt{3n+1}}$ per ogni $n\geqslant 0$.
>
> È ora il momento di studiare la legge di $D_n$ stessa.
>
> 8. Determinare, per ogni intero $j$ tale che $0\leqslant j\leqslant 2n$, la probabilità $p_j$ che la pallina di numero $j$ sia eliminata alla prima selezione.
>
> 9. Dimostrare che, se $n\geqslant 3$, allora $p_j\geqslant\dfrac{1}{2n}$ per ogni intero $j$ tale che $0\leqslant j\leqslant 2n$.
>
> 10. Si indica con $M_n$ la più grande delle probabilità $\mathbb{P}[D_n=j]$ quando $0\leqslant j\leqslant 2n$. Dimostrare che $M_n$ tende a $0$ quando $n$ tende a $+\infty$.
>
> 2.4 Il risultato più probabile
>
> Si ricorda che, per due eventi $A$ e $B$, $A\setminus B$ indica l’evento secondo cui $A$ si realizza, ma non $B$. Inoltre, se $\mathbb{P}[B]\neq 0$, $\mathbb{P}_B[A]$ indica la probabilità condizionata di $A$ sapendo $B$.
>
> Si vuole dimostrare, per ogni intero $n\geqslant 1$, che $\mathbb{P}[D_n=n]=M_n$. A questo scopo si dimostrerà la proprietà $\mathscr{P}_n$ seguente:
>
> Per ogni intero $k$ tale che $0\leqslant k\leqslant n-1$, si ha $\mathbb{P}[D_n=k]\leqslant\mathbb{P}[D_n=k+1]$.
>
> 11. Dimostrare che, se $\mathscr{P}_n$ è vera, allora $\mathbb{P}[D_n=n]=M_n$.
>
> 12. Dimostrare $\mathscr{P}_1$.
>
> Si suppone ora di disporre di un intero $n\geqslant 2$ tale che $\mathscr{P}_{n-1}$ sia vera, e di un intero $k$ tale che $0\leqslant k\leqslant n-1$.
>
> 13. Per ogni intero $\ell$ compreso tra $0$ e $2n$, distinto da $k$ e da $k+1$, si indica con $X_\ell$ l’evento secondo cui le tre palline di numeri $k$, $k+1$ e $\ell$ sono scelte alla prima selezione.
>
> a. Perché, se $\ell>k+1$, si ha $\mathbb{P}_{X_\ell}[D_n=k]=0$ e $\mathbb{P}_{X_\ell}[D_n=k+1]=\mathbb{P}[D_{n-1}=k]$?
>
> b. Dare risultati analoghi su $\mathbb{P}_{X_\ell}[D_n=k]$ e $\mathbb{P}_{X_\ell}[D_n=k+1]$ quando $\ell<k$.
>
> c. Si indica ora con $X$ l’evento secondo cui le due palline di numeri $k$ e $k+1$ sono scelte alla prima selezione. Dimostrare che $\mathbb{P}_X[D_n=k]\leqslant\mathbb{P}_X[D_n=k+1]$.
>
> 14. Sia $Y$ l’evento secondo cui una delle palline di numeri $k$ e $k+1$ è eliminata alla prima selezione.
>
> a. Dimostrare che $\mathbb{P}_{Y\setminus X}[D_n=k]=\mathbb{P}_{Y\setminus X}[D_n=k+1]$.
>
> b. Dedurne che $\mathbb{P}_Y[D_n=k]\leqslant\mathbb{P}_Y[D_n=k+1]$.
>
> 15. Siano $a$, $b$ e $c$ i numeri delle tre palline scelte alla prima selezione, con $a<b<c$.
>
> a. Sia $G$ l’evento secondo cui $c<k$. Dimostrare che $\mathbb{P}_G[D_n=k]\leqslant\mathbb{P}_G[D_n=k+1]$.
>
> b. Sia $H$ l’evento secondo cui $a<k$ e $k+1<c$. Dimostrare che $\mathbb{P}_H[D_n=k]\leqslant\mathbb{P}_H[D_n=k+1]$.
>
> c. Sia $I$ l’evento secondo cui $k+1<a$. Dimostrare che, se $k\leqslant n-2$, allora $\mathbb{P}_I[D_n=k]\leqslant\mathbb{P}_I[D_n=k+1]$.
>
> 16. Dimostrare che, se $k\leqslant n-2$, allora $\mathbb{P}[D_n=k]\leqslant\mathbb{P}[D_n=k+1]$.
>
> 17. Dimostrare $\mathscr{P}_n$.

**Topic:** [[topic_probabilita|Probabilita e statistica]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_casework|Analisi per casi]], [[method_ricorsione|Ricorsione]], [[method_induzione|Induzione]], [[method_conteggio|Conteggio combinatorio]], [[method_simmetria|Sfruttamento della simmetria]]
**Abilita:** [[skill_modellizzazione|Modellizzazione / traduzione del testo]], [[skill_casework_accurato|Casework accurato]], [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_stima|Stima e approssimazione]], [[skill_manipolazione_algebrica|Manipolazione algebrica]]
**Area:** [[Combinatoria, Logica e Probabilita]]


<div class="qlang-split" data-lang="en"></div>


*Probability problem on the number D_n of balls eliminated/remaining: study the probabilities p_j that ball number j is eliminated in the first selection, the largest probability M_n, the most probable result via property P_n (P(D_n=n)=M_n), and a chain of inequalities P(D_n=k)<=P(D_n=k+1) for k<=n-2. ONLY questions 8-17 are visible in the images (the statement/setup and questions 1-7 are not shown).*

> **Problem 2: The law of the middle**
>
> Let $n$ be a nonzero natural number. In a bag one places $2n+1$ balls, indistinguishable by touch and numbered $0,1,2,\ldots,2n$. The bag is then emptied gradually until a single ball remains, by the following protocol:
>
> - three balls are drawn at once;
> - if the three balls drawn have numbers $a$, $b$ and $c$, with $a<b<c$, the balls numbered $a$ and $c$ are eliminated and the ball numbered $b$ is put back in the bag;
> - the previous operations are repeated.
>
> After $n$ draws, only one ball remains, and $D_n$ denotes its number. For every integer $k$, $\mathbb{P}[D_n=k]$ denotes the probability that the last ball left in the bag is the one numbered $k$.
>
> 2.1 Small cases
>
> 1. Determine the law of the random variable $D_1$.
>
> 2. Determine the law of the random variable $D_2$.
>
> 2.2 Extreme values and symmetry
>
> 3. Determine the probability $\mathbb{P}[D_n=0]$.
>
> 4. Determine the probability $\mathbb{P}[D_n=1]$ as a function of $n$.
>
> 5. Let $i$ be an integer such that $0\leqslant i\leqslant 2n$. Why does one have $\mathbb{P}[D_n=i]=\mathbb{P}[D_n=2n-i]$?
>
> 6. Compute the expectation of the random variable $D_n$ as a function of $n$.
>
> 2.3 Limiting behaviour
>
> In this part one wishes to study the law of $D_n$ as $n$ tends to $+\infty$. To make the study easier, a preliminary result is proved first.
>
> 7. Consider the sequence $(u_n)_{n\geqslant 0}$ defined by $u_0=1$ and by
> $$u_n=\frac{1}{2}\times\frac{3}{4}\times\frac{5}{6}\times\cdots\times\frac{2n-1}{2n}$$
> for every $n\geqslant 1$. Show that $u_n\leqslant\dfrac{1}{\sqrt{3n+1}}$ for every $n\geqslant 0$.
>
> It is now time to study the law of $D_n$ itself.
>
> 8. Determine, for every integer $j$ such that $0\leqslant j\leqslant 2n$, the probability $p_j$ that the ball numbered $j$ is eliminated at the first selection.
>
> 9. Show that if $n\geqslant 3$, then $p_j\geqslant\dfrac{1}{2n}$ for every integer $j$ such that $0\leqslant j\leqslant 2n$.
>
> 10. Write $M_n$ for the largest of the probabilities $\mathbb{P}[D_n=j]$ when $0\leqslant j\leqslant 2n$. Show that $M_n$ tends to $0$ as $n$ tends to $+\infty$.
>
> 2.4 The most probable result
>
> Recall that, for two events $A$ and $B$, $A\setminus B$ denotes the event that $A$ occurs but not $B$. Moreover, if $\mathbb{P}[B]\neq 0$, $\mathbb{P}_B[A]$ denotes the conditional probability of $A$ given $B$.
>
> One wishes to show, for every integer $n\geqslant 1$, that $\mathbb{P}[D_n=n]=M_n$. To that end one will prove the following property $\mathscr{P}_n$:
>
> For every integer $k$ such that $0\leqslant k\leqslant n-1$, one has $\mathbb{P}[D_n=k]\leqslant\mathbb{P}[D_n=k+1]$.
>
> 11. Show that if $\mathscr{P}_n$ is true, then $\mathbb{P}[D_n=n]=M_n$.
>
> 12. Prove $\mathscr{P}_1$.
>
> Assume now that one has an integer $n\geqslant 2$ such that $\mathscr{P}_{n-1}$ is true, and an integer $k$ such that $0\leqslant k\leqslant n-1$.
>
> 13. For every integer $\ell$ between $0$ and $2n$, distinct from $k$ and from $k+1$, write $X_\ell$ for the event that the three balls numbered $k$, $k+1$ and $\ell$ are chosen at the first selection.
>
> a. Why, if $\ell>k+1$, does one have $\mathbb{P}_{X_\ell}[D_n=k]=0$ and $\mathbb{P}_{X_\ell}[D_n=k+1]=\mathbb{P}[D_{n-1}=k]$?
>
> b. Give analogous results for $\mathbb{P}_{X_\ell}[D_n=k]$ and $\mathbb{P}_{X_\ell}[D_n=k+1]$ when $\ell<k$.
>
> c. Write now $X$ for the event that the two balls numbered $k$ and $k+1$ are chosen at the first selection. Show that $\mathbb{P}_X[D_n=k]\leqslant\mathbb{P}_X[D_n=k+1]$.
>
> 14. Let $Y$ be the event that one of the balls numbered $k$ and $k+1$ is eliminated at the first selection.
>
> a. Show that $\mathbb{P}_{Y\setminus X}[D_n=k]=\mathbb{P}_{Y\setminus X}[D_n=k+1]$.
>
> b. Deduce that $\mathbb{P}_Y[D_n=k]\leqslant\mathbb{P}_Y[D_n=k+1]$.
>
> 15. Let $a$, $b$ and $c$ be the numbers of the three balls chosen at the first selection, with $a<b<c$.
>
> a. Let $G$ be the event that $c<k$. Show that $\mathbb{P}_G[D_n=k]\leqslant\mathbb{P}_G[D_n=k+1]$.
>
> b. Let $H$ be the event that $a<k$ and $k+1<c$. Show that $\mathbb{P}_H[D_n=k]\leqslant\mathbb{P}_H[D_n=k+1]$.
>
> c. Let $I$ be the event that $k+1<a$. Show that if $k\leqslant n-2$, then $\mathbb{P}_I[D_n=k]\leqslant\mathbb{P}_I[D_n=k+1]$.
>
> 16. Show that if $k\leqslant n-2$, then $\mathbb{P}[D_n=k]\leqslant\mathbb{P}[D_n=k+1]$.
>
> 17. Prove $\mathscr{P}_n$.

**Topic:** [[topic_probabilita|Probabilità]], [[topic_combinatoria|Combinatoria]]
**Metodo:** [[method_casework|Casework]], [[method_ricorsione|Ricorsione]], [[method_induzione|Induzione]], [[method_conteggio|Conteggio]], [[method_simmetria|Simmetria]]
**Abilita:** [[skill_modellizzazione|Modellizzazione]], [[skill_casework_accurato|Casework accurato]], [[skill_conteggio_sistematico|Conteggio sistematico]], [[skill_stima|Stima]], [[skill_manipolazione_algebrica|Algebraic manipulation]]
**Area:** [[Combinatoria, Logica e Probabilita|Combinatorics, logic and probability]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1mpuoT_Bn4czxgorxXLmkmdqsNnb4j2Av/view)

> [!warning] Estratto/tradotto da verificare con la fonte.



<span class="atom-split" id="q04" data-atom="q04" data-title="Quesito 4" data-tags="topic_algebra,topic_disuguaglianze,topic_insiemi_funzioni,topic_trigonometria,method_disuguaglianze,method_casework,method_trigonometria,method_fattorizzazione,skill_manipolazione_algebrica,skill_astrazione,skill_riconoscimento_pattern,skill_ragionamento_geometrico"></span>

<div class="qlang-switch" data-default="fr"></div>


*Que la force soit avec f : une fonction strictement positive sur un intervalle ouvert de ]0, +∞[ est k-forte ou k-faible selon le signe d’un produit ; exemples, critères, monotonie, dérivées et inégalités.*

> Problème 3 : Que la force soit avec $f$ !
>
> Dans tout le problème, $k$ désigne un entier naturel non nul, $I$ un intervalle ouvert de $]0,+\infty[$, et $f$ une fonction définie sur $I$ et à valeurs strictement positives.
>
> On dit que la fonction $f$ est « $k$-forte » si, pour tous les réels $x$ et $y$ appartenant à $I$,
> $$\left(y^k f(y)-x^k f(x)\right)\left(\frac{f(y)}{y^k}-\frac{f(x)}{x^k}\right)\geqslant 0.$$
> On dit que $f$ est « $k$-faible » si, pour tous les réels $x$ et $y$ appartenant à $I$,
> $$\left(y^k f(y)-x^k f(x)\right)\left(\frac{f(y)}{y^k}-\frac{f(x)}{x^k}\right)\leqslant 0.$$
>
> 3.1 Quelques exemples et propriétés
>
> 1. Démontrer que la fonction $f_1$ définie sur l’intervalle $]0,+\infty[$ par $f_1(x)=x^2$ est $1$-forte et $3$-faible.
>
> 2. Démontrer que la fonction $f_2$ définie sur l’intervalle $]0,1[$ par $f_2(x)=\exp(x)$ est $1$-faible mais pas $1$-forte.
>
> 3. Démontrer que la fonction $f_3$ définie sur l’intervalle $]1,+\infty[$ par $f_3(x)=\exp(x)$ est $1$-forte mais pas $1$-faible.
>
> 4. Démontrer que la fonction $f_4$ définie sur l’intervalle $]0,+\infty[$ par $f_4(x)=\dfrac{1}{x}$ est $k$-faible pour tout entier $k\geqslant 1$.
>
> 5. Existe-t-il une fonction définie sur l’intervalle $]0,+\infty[$ qui soit $k$-forte pour tout entier $k\geqslant 1$ ?
>
> 3.2 Quelques critères de force et de faiblesse
>
> 6. Démontrer que $f$ est $k$-forte si et seulement si
> $$\frac{x^k}{y^k}+\frac{y^k}{x^k}\leqslant\frac{f(x)}{f(y)}+\frac{f(y)}{f(x)}$$
> pour tous les réels $x$ et $y$ appartenant à $I$, et que $f$ est $k$-faible si et seulement si
> $$\frac{x^k}{y^k}+\frac{y^k}{x^k}\geqslant\frac{f(x)}{f(y)}+\frac{f(y)}{f(x)}$$
> pour tous les réels $x$ et $y$ appartenant à $I$.
>
> 7. Démontrer que $f$ est $k$-forte si et seulement si
> $$\frac{\max\bigl(x^k,y^k\bigr)}{\min\bigl(x^k,y^k\bigr)}\leqslant\frac{\max\bigl(f(x),f(y)\bigr)}{\min\bigl(f(x),f(y)\bigr)}$$
> pour tous les réels $x$ et $y$ appartenant à $I$, et que $f$ est $k$-faible si et seulement si
> $$\frac{\max\bigl(x^k,y^k\bigr)}{\min\bigl(x^k,y^k\bigr)}\geqslant\frac{\max\bigl(f(x),f(y)\bigr)}{\min\bigl(f(x),f(y)\bigr)}$$
> pour tous les réels $x$ et $y$ appartenant à $I$.
>
> 8. On note $g_k$ et $h_k$ les fonctions définies sur $I$ par :
> $$g_k(x)=x^k f(x)\qquad\text{et}\qquad h_k(x)=\frac{f(x)}{x^k}.$$
>
>     a. Démontrer que, si $g_k$ et $h_k$ sont monotones, alors $f$ est $k$-forte ou $k$-faible.
>
>     b. Démontrer que, si $f$ est $k$-faible, alors $g_k$ et $h_k$ sont monotones.
>
>     c. Soit $f$ la fonction définie sur l’intervalle $I=]0,+\infty[$ par
> $$f(x)=\begin{cases} x & \text{si }0<x<1\\ 4 & \text{si }x=1\\ x & \text{si }1<x<2\\ 4x & \text{si }2\leqslant x.\end{cases}$$
> Démontrer que $f$ est $1$-forte mais que les fonctions $g_1$ et $h_1$ ne sont pas monotones.
>
> 9. On suppose dans cette question que $f$ est dérivable sur $I$ et que sa dérivée $f'$ est continue sur $I$.
>
>     a. Démontrer que, si $\bigl|f'(x)\bigr|\geqslant k\dfrac{f(x)}{x}$ pour tout réel $x\in I$, alors $f$ est $k$-forte.
>
>     b. Démontrer que, si $\bigl|f'(x)\bigr|\leqslant k\dfrac{f(x)}{x}$ pour tout réel $x\in I$, alors $f$ est $k$-faible.
>
>     c. Démontrer que les réciproques aux questions 9.a. et 9.b. sont vraies.
>
> 3.3 Une multitude de fonctions fortes et faibles
>
> On dit que la fonction $f$ est « forte » s’il existe un entier $k\geqslant 1$ pour lequel $f$ est $k$-forte, et que $f$ est « faible » s’il existe un entier $k\geqslant 1$ pour lequel $f$ est $k$-faible.
>
> 10. Démontrer que, si $f$ est faible, la fonction $F$ définie sur $I$ par $F(x)=\dfrac{1}{f(x)}$ est forte.
>
> 11. Démontrer que, si deux fonctions $f$ et $g$ définies sur $I$ sont faibles, les fonctions $f+g$, $f\times g$ et $\dfrac{f}{g}$ sont faibles.
>
> 12. Démontrer à l’aide de contre-exemples que, si deux fonctions $f$ et $g$ définies sur $I$ sont fortes, les fonctions $f+g$, $f\times g$ et $\dfrac{f}{g}$ ne sont pas nécessairement fortes.
>
> 13. Soit $f$ une fonction définie sur $I$ et à valeurs strictement positives, et $g$ une fonction définie sur $]0,+\infty[$.
>
>     a. Démontrer que, si $f$ et $g$ sont faibles, la fonction $g\circ f$ est faible.
>
>     b. Démontrer que, si $f$ et $g$ sont fortes, la fonction $g\circ f$ est forte.
>
> 3.4 Application à la démonstration d’inégalités
>
> 14. Soient $a$, $b$ et $c$ trois réels strictement positifs, et $n$ un entier naturel non nul. Démontrer que :
> $$\left(\frac{a+c}{b+c}\right)^n+\left(\frac{b+c}{a+c}\right)^n\leqslant\left(\frac{a}{b}\right)^n+\left(\frac{b}{a}\right)^n.$$
>
> 15. Dans cette question, on pourra utiliser le fait que les fonctions $\cos$ et $\sin$ sont dérivables sur $\bigl]0,\dfrac{\pi}{2}\bigr[$ de dérivées respectivement $\cos'=-\sin$ et $\sin'=\cos$. La fonction $\tan$ est définie sur $\bigl]0,\dfrac{\pi}{2}\bigr[$ par $\tan(x)=\dfrac{\sin(x)}{\cos(x)}$. Soient $a$ et $b$ deux nombres réels de l’intervalle $\bigl]0,\dfrac{\pi}{2}\bigr[$, démontrer que :
> $$\frac{\sin(a)}{\sin(b)}+\frac{\sin(b)}{\sin(a)}\leqslant\frac{a}{b}+\frac{b}{a}\leqslant\frac{\tan(a)}{\tan(b)}+\frac{\tan(b)}{\tan(a)}.$$

**Topic:** [[topic_algebra|Algebra]], [[topic_disuguaglianze|Disuguaglianze]], [[topic_insiemi_funzioni|Insiemi e funzioni]], [[topic_trigonometria|Trigonometria]]
**Metodo:** [[method_disuguaglianze|Disuguaglianze]], [[method_casework|Casework]], [[method_trigonometria|Trigonometria]], [[method_fattorizzazione|Fattorizzazione]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_astrazione|Astrazione]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Algebra e Analisi]], [[Geometria]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1mpuoT_Bn4czxgorxXLmkmdqsNnb4j2Av/view)

> [!warning] Estratto/tradotto da verificare con la fonte.


<div class="qlang-split" data-lang="it"></div>


*Que la force soit avec f!: una funzione positiva f su un sottoinsieme di intervalli I di [0,+inf) è chiamata k-forte o k-fragile a seconda del segno di (y^k f(y) - x^k f(x)) f(y)/y^k - f(x)/x^k); esempi, criteri equivalenti, monotonia di g_k=x^k f e h_k=f/x^k, criteri derivati, prodotti/composti e applicazioni alle disuguaglianze (a,b,c mezzi di potenza e una disuguaglianza sin/tanc).*

> Problemi 3: "Que la force soit avec $f$ !" (La forza sia con $f$!). In tutto questo problema, $k$ designa un intero naturale non zero, $I$ un intervallo incluso in $]0,+\infty[$, e $f$ una funzione definita su $I$ con valori strettamente positivi. Si dice che la funzione $f$ è "$k$-forte" se, per tutti i valori $x$ e $y$ appartenenti a $I$, $$\left(y^k f(y)-x^k f(x)\right)\left(\frac{f(y)}{y^k}-\frac{f(x)}{x^k}\right)\ge0$$ Si dice che $f$ è "$k$-debole" se, per tutti i valori $x$ e $y$ appartenenti a $I$, $$\left(y^k f(y)-x^k f(x)\right)\left(\frac{f(y)}{y^k}-\frac{f(x)}{x^k}\right)\le0$$
> 
> 3.1 Alcuni esempi e proprietà. 1. Dimostrare che la funzione $f_1$ definita nell'intervallo $]0,+\infty[$ da $f_1(x)=x^2$ è $1$-forte e $3$-debole. 2. Dimostrare che la funzione $f_2$ definita nell'intervallo $]0,1[$ da $f_2(x)=\exp(x)$ è $1$ debole ma non $1$ forte. 3. Dimostrare che la funzione $f_3$ definita nell'intervallo $]1,+\infty[$ da $f_3(x)=\exp(x)$ è $1$-forte ma non $1$-debole. 4. Dimostrare che la funzione $f_4$ definita nell'intervallo $]0,+\infty[$ da $f_4(x)=\frac{1}{x}$ è $k$ debole per ogni intero $k\ge1$. 5. Esiste una funzione definita nell'intervallo $]0,+\infty[$ che è $k$-forte per ogni numero intero $k\ge1$?
> 
> 3.2 Alcuni criteri di forza e debolezza. 6. Dimostrare che $f$ è $k$-forte se e solo se $$\frac{x^k}{y^k}+\frac{y^k}{x^k}\le\frac{f(x)}{f(y)}+\frac{f(y)}{f(x)}$$ per tutti i valori $x$ e $y$ appartenenti a $I$, e che $f$ è $k$-debole se e solo se $$\frac{x^k}{y^k}+\frac{y^k}{x^k}\ge\frac{f(x)}{f(y)}+\frac{f(y)}{f(x)}$$ per tutti i valori $x$ e $y$ appartenenti a $I$. 7. Dimostrare che $f$ è $k$-forte se e solo se $$\frac{\max(x^k,y^k)}{\min(x^k,y^k)}\le\frac{\max(f(x),f(y))}{\min(f(x),f(y))}$$ per tutti i reali $x$ e $y$ appartenenti a $I$, e che $f$ è $k$-debole se e solo se $$\frac{\max(x^k,y^k)}{\min(x^k,y^k)}\ge\frac{\max(f(x),f(y))}{\min(f(x),f(y))}$$ per tutti i reali $x$ e $y$ appartenenti a $I$. 8. Una nota $g_k$ e $h_k$ le funzioni definite su $I$ da: $$g_k(x)=x^k f(x)\qquad\text{and}\qquad h_k(x)=\frac{f(x)}{x^k}$$ a. Dimostrare che, se $g_k$ e $h_k$ sono monotoni, allora $f$ è $k$-forte o $k$-debole. b. Dimostrare che, se $f$ è $k$ debole, $g_k$ e $h_k$ sono monotoni. c. Se $f$ è la funzione definita nell'intervallo $I=]0,+\infty[$ da $$f(x)=\begin{cases}x&\text{if }0<x<1\\4&\text{if }x=1\\x&\text{if }1<x<2\\4x&\text{if }2\le x\end{cases}$$ Mostri che $f$ è $1$-forte ma che le funzioni $g_1$ e $h_1$ non sono monotone. 9. In questa domanda si suppone che $f$ sia differenziabile su $I$ e che la sua derivata $f'$ sia continua su $I$. a. Mostra che, se $|f'(x)|\ge k\frac{f(x)}{x}$ per ogni reale $x\in I$, allora $f$ è $k$-forte. b. Mostrare che, se $|f'(x)|\le k\frac{f(x)}{x}$ per ogni reale $x\in I$, allora $f$ è $k$ debole. c. Mostrare che le conversazioni delle domande 9.a. e 9.b. sono veri.
> 
> 3.3 Una moltitudine di funzioni forti e deboli. Si dice che la funzione $f$ è "forte" se esiste un intero $k\ge1$ per il quale $f$ è $k$-forte, e "debole" se esiste un intero $k\ge1$ per il quale $f$ è $k$-debole. 10. Dimostrare che, se $f$ è debole, la funzione $F$ definita su $I$ da $F(x)=\frac{1}{f(x)}$ è forte. 11. Dimostrare che, se due funzioni $f$ e $g$ definite su $I$ sono deboli, le funzioni $f+g$, $f\times g$ e $\frac{f}{g}$ sono deboli. 12. Mostrare, con l'aiuto di esempi contrastanti, che se due funzioni $f$ e $g$ definite su $I$ sono forti, le funzioni $f+g$, $f\times g$ e $\frac{f}{g}$ non sono necessariamente forti. 13. Sia $f$ una funzione definita su $I$ con valori strettamente positivi, e $g$ una funzione definita su $]0,+\infty[$. a. Dimostrare che, se $f$ e $g$ sono deboli, la funzione $g\circ f$ è debole. b. Dimostrare che, se $f$ e $g$ sono forti, la funzione $g\circ f$ è forte.
> 
> 3.4 Applicazione alla dimostrazione delle disuguaglianze. 14. Lasciate che $a,b$ e $c$ siano tre reali strettamente positivi e $n$ un intero naturale non zero. Mostra che: $$\left(\frac{a+c}{b+c}\right)^n+\left(\frac{b+c}{a+c}\right)^n\le\left(\frac{a}{b}\right)^n+\left(\frac{b}{a}\right)^n$$ 15. In questa domanda si può usare il fatto che le funzioni $\cos$ e $\sin$ sono differenziabili su $]0,\frac{\pi}{2}[$ con derivati rispettivamente $\cos'=-\sin$ e $\sin'=\cos$. La funzione $\tan$ è definita su $]0,\frac{\pi}{2}[$ da $\tan(x)=\frac{\sin(x)}{\cos(x)}$. Siano $a$ e $b$ due numeri reali dell'intervallo $]0,\frac{\pi}{2}[$, mostrando che: $$\frac{\sin(a)}{\sin(b)}+\frac{\sin(b)}{\sin(a)}\le\frac{a}{b}+\frac{b}{a}\le\frac{\tan(a)}{\tan(b)}+\frac{\tan(b)}{\tan(a)}$$

**Topic:** [[topic_algebra|Algebra]], [[topic_disuguaglianze|Disuguaglianze]], [[topic_insiemi_funzioni|Insiemi e funzioni]], [[topic_trigonometria|Trigonometria]]
**Metodo:** [[method_disuguaglianze|Disuguaglianze classiche]], [[method_casework|Analisi per casi]], [[method_trigonometria|Tecniche trigonometriche]], [[method_fattorizzazione|Fattorizzazione / manipolazione algebrica]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_astrazione|Astrazione / generalizzazione]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Algebra e Analisi]], [[Geometria]]


<div class="qlang-split" data-lang="en"></div>


*Que la force soit avec f!: a positive function f on an interval I subset of [0,+inf) is called k-strong or k-weak depending on the sign of (y^k f(y) - x^k f(x))(f(y)/y^k - f(x)/x^k); examples, equivalent criteria, monotonicity of g_k=x^k f and h_k=f/x^k, derivative criteria, products/compositions, and applications to inequalities (a,b,c power means and a sin/tan inequality).*

> Probleme 3: "Que la force soit avec $f$ !" (May the force be with $f$!). In all of this problem, $k$ designates a non-zero natural integer, $I$ an interval included in $]0,+\infty[$, and $f$ a function defined on $I$ with strictly positive values.
> One says that the function $f$ is "$k$-strong" if, for all reals $x$ and $y$ belonging to $I$,
> $$\left(y^k f(y)-x^k f(x)\right)\left(\frac{f(y)}{y^k}-\frac{f(x)}{x^k}\right)\ge0$$
> One says that $f$ is "$k$-weak" if, for all reals $x$ and $y$ belonging to $I$,
> $$\left(y^k f(y)-x^k f(x)\right)\left(\frac{f(y)}{y^k}-\frac{f(x)}{x^k}\right)\le0$$
> 
> 3.1 Some examples and properties.
> 1. Show that the function $f_1$ defined on the interval $]0,+\infty[$ by $f_1(x)=x^2$ is $1$-strong and $3$-weak.
> 2. Show that the function $f_2$ defined on the interval $]0,1[$ by $f_2(x)=\exp(x)$ is $1$-weak but not $1$-strong.
> 3. Show that the function $f_3$ defined on the interval $]1,+\infty[$ by $f_3(x)=\exp(x)$ is $1$-strong but not $1$-weak.
> 4. Show that the function $f_4$ defined on the interval $]0,+\infty[$ by $f_4(x)=\frac{1}{x}$ is $k$-weak for every integer $k\ge1$.
> 5. Does there exist a function defined on the interval $]0,+\infty[$ that is $k$-strong for every integer $k\ge1$?
> 
> 3.2 Some criteria of strength and weakness.
> 6. Show that $f$ is $k$-strong if and only if
> $$\frac{x^k}{y^k}+\frac{y^k}{x^k}\le\frac{f(x)}{f(y)}+\frac{f(y)}{f(x)}$$
> for all reals $x$ and $y$ belonging to $I$, and that $f$ is $k$-weak if and only if
> $$\frac{x^k}{y^k}+\frac{y^k}{x^k}\ge\frac{f(x)}{f(y)}+\frac{f(y)}{f(x)}$$
> for all reals $x$ and $y$ belonging to $I$.
> 7. Show that $f$ is $k$-strong if and only if
> $$\frac{\max(x^k,y^k)}{\min(x^k,y^k)}\le\frac{\max(f(x),f(y))}{\min(f(x),f(y))}$$
> for all reals $x$ and $y$ belonging to $I$, and that $f$ is $k$-weak if and only if
> $$\frac{\max(x^k,y^k)}{\min(x^k,y^k)}\ge\frac{\max(f(x),f(y))}{\min(f(x),f(y))}$$
> for all reals $x$ and $y$ belonging to $I$.
> 8. One notes $g_k$ and $h_k$ the functions defined on $I$ by:
> $$g_k(x)=x^k f(x)\qquad\text{and}\qquad h_k(x)=\frac{f(x)}{x^k}$$
>    a. Show that, if $g_k$ and $h_k$ are monotone, then $f$ is $k$-strong or $k$-weak.
>    b. Show that, if $f$ is $k$-weak, then $g_k$ and $h_k$ are monotone.
>    c. Let $f$ be the function defined on the interval $I=]0,+\infty[$ by
> $$f(x)=\begin{cases}x&\text{if }0<x<1\\4&\text{if }x=1\\x&\text{if }1<x<2\\4x&\text{if }2\le x\end{cases}$$
>    Show that $f$ is $1$-strong but that the functions $g_1$ and $h_1$ are not monotone.
> 9. One supposes in this question that $f$ is differentiable on $I$ and that its derivative $f'$ is continuous on $I$.
>    a. Show that, if $|f'(x)|\ge k\frac{f(x)}{x}$ for every real $x\in I$, then $f$ is $k$-strong.
>    b. Show that, if $|f'(x)|\le k\frac{f(x)}{x}$ for every real $x\in I$, then $f$ is $k$-weak.
>    c. Show that the converses of questions 9.a. and 9.b. are true.
> 
> 3.3 A multitude of strong and weak functions.
> One says that the function $f$ is "strong" if there exists an integer $k\ge1$ for which $f$ is $k$-strong, and "weak" if there exists an integer $k\ge1$ for which $f$ is $k$-weak.
> 10. Show that, if $f$ is weak, the function $F$ defined on $I$ by $F(x)=\frac{1}{f(x)}$ is strong.
> 11. Show that, if two functions $f$ and $g$ defined on $I$ are weak, the functions $f+g$, $f\times g$ and $\frac{f}{g}$ are weak.
> 12. Show, with the help of counter-examples, that if two functions $f$ and $g$ defined on $I$ are strong, the functions $f+g$, $f\times g$ and $\frac{f}{g}$ are not necessarily strong.
> 13. Let $f$ be a function defined on $I$ with strictly positive values, and $g$ a function defined on $]0,+\infty[$.
>    a. Show that, if $f$ and $g$ are weak, the function $g\circ f$ is weak.
>    b. Show that, if $f$ and $g$ are strong, the function $g\circ f$ is strong.
> 
> 3.4 Application to the demonstration of inequalities.
> 14. Let $a,b$ and $c$ be three strictly positive reals, and $n$ a non-zero natural integer. Show that:
> $$\left(\frac{a+c}{b+c}\right)^n+\left(\frac{b+c}{a+c}\right)^n\le\left(\frac{a}{b}\right)^n+\left(\frac{b}{a}\right)^n$$
> 15. In this question, one may use the fact that the functions $\cos$ and $\sin$ are differentiable on $]0,\frac{\pi}{2}[$ with derivatives respectively $\cos'=-\sin$ and $\sin'=\cos$. The function $\tan$ is defined on $]0,\frac{\pi}{2}[$ by $\tan(x)=\frac{\sin(x)}{\cos(x)}$. Let $a$ and $b$ be two real numbers of the interval $]0,\frac{\pi}{2}[$, show that:
> $$\frac{\sin(a)}{\sin(b)}+\frac{\sin(b)}{\sin(a)}\le\frac{a}{b}+\frac{b}{a}\le\frac{\tan(a)}{\tan(b)}+\frac{\tan(b)}{\tan(a)}$$

**Topic:** [[topic_algebra|Algebra]], [[topic_disuguaglianze|Disuguaglianze]], [[topic_insiemi_funzioni|Insiemi e funzioni]], [[topic_trigonometria|Trigonometria]]
**Metodo:** [[method_disuguaglianze|Disuguaglianze]], [[method_casework|Casework]], [[method_trigonometria|Trigonometria]], [[method_fattorizzazione|Fattorizzazione]]
**Abilita:** [[skill_manipolazione_algebrica|Manipolazione algebrica]], [[skill_astrazione|Astrazione]], [[skill_riconoscimento_pattern|Riconoscimento di pattern]], [[skill_ragionamento_geometrico|Ragionamento geometrico]]
**Area:** [[Algebra e Analisi]], [[Geometria]]
**Fonte:** [apri PDF](https://drive.google.com/file/d/1mpuoT_Bn4czxgorxXLmkmdqsNnb4j2Av/view)

> [!warning] Estratto/tradotto da verificare con la fonte.
