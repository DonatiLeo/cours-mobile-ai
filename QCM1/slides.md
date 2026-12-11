---
favicon: ./assets/favicon.svg
theme: slidev-theme-mobileai
title: QCM 1 — Le Langage Kotlin
titleTemplate: '%s — MIAGE Nice'
author: Leo Donati
info: |
  ## QCM 1 — Le Langage Kotlin
  Auto-évaluation — Chapitre 1 : Le Langage Kotlin
  Cours M2 MIAGE (2026-2027) — Université Côte d'Azur / DS4H
colorSchema: auto
aspectRatio: 16/9
canvasWidth: 960
lineNumbers: true
selectable: true
transition: slide-left
fonts:
  sans: Calibri, Helvetica Neue, Arial, sans-serif
  mono: JetBrains Mono, Fira Code, Consolas, monospace
  provider: none
class: cover-slide
---

<div class="cover-hero">
  <h1 class="cover-title">
    QCM 1 — Le Langage Kotlin<br />
    <span style="font-size: 0.55em; font-weight: 400; opacity: 0.85;">30 questions — Auto-évaluation notée sur 20</span>
  </h1>
  <div class="mt-6 flex gap-3">
    <button type="button" class="quiz-btn primary" @click="$slidev.nav.go(2)">
      Commencer le QCM →
    </button>
    <button type="button" class="quiz-btn secondary" @click="$slidev.nav.go(32)">
      Voir ma note
    </button>
  </div>
  <div class="cover-meta">
    <div class="miage">MIAGE</div>
    <div class="year">2026-2027</div>
    <div class="author">Leo Donati</div>
  </div>
</div>

---

# QCM 1 — Question 1

<QuizQuestion
  quiz-id="qcm1"
  :question-index="1"
  :total-questions="30"
  :slide-page="2"
  id="Kotlin_Q01_val_var"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Quel mot-clé déclare une variable en lecture seule (non réassignable) en Kotlin ?"
  options-json="[{&quot;text&quot;:&quot;var&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;const&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;let&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;val&quot;,&quot;weight&quot;:100}]"
  feedback=""
/>

---

# QCM 1 — Question 2

<QuizQuestion
  quiz-id="qcm1"
  :question-index="2"
  :total-questions="30"
  :slide-page="3"
  id="Kotlin_Q02_var"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Quel mot-clé permet de déclarer une variable réassignable ?"
  options-json="[{&quot;text&quot;:&quot;var&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;val&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;final&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;mutable&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 3

<QuizQuestion
  quiz-id="qcm1"
  :question-index="3"
  :total-questions="30"
  :slide-page="4"
  id="Kotlin_Q03_inference"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Que signifie l’inférence de type en Kotlin ?"
  options-json="[{&quot;text&quot;:&quot;Le type d’une variable change automatiquement à l’exécution&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Le type n’est jamais vérifié par le compilateur&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Le programme convertit toujours les valeurs en String&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Le compilateur peut déduire le type à partir du contexte ou de la valeur initiale&quot;,&quot;weight&quot;:100}]"
  feedback=""
/>

---

# QCM 1 — Question 4

<QuizQuestion
  quiz-id="qcm1"
  :question-index="4"
  :total-questions="30"
  :slide-page="5"
  id="Kotlin_Q04_nullable"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Comment déclare-t-on une variable String qui peut contenir null ?"
  options-json="[{&quot;text&quot;:&quot;String?&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;?String&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Nullable&lt;String&gt;&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;String!&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 5

<QuizQuestion
  quiz-id="qcm1"
  :question-index="5"
  :total-questions="30"
  :slide-page="6"
  id="Kotlin_Q05_safe_call"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Quel opérateur permet d’appeler une propriété ou une méthode seulement si l’objet n’est pas null ?"
  options-json="[{&quot;text&quot;:&quot;?.&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;..&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;?:&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;!!&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 6

<QuizQuestion
  quiz-id="qcm1"
  :question-index="6"
  :total-questions="30"
  :slide-page="7"
  id="Kotlin_Q06_elvis"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Quel est le rôle de l’opérateur Elvis ?: ?"
  options-json="[{&quot;text&quot;:&quot;Fournir une valeur alternative lorsque l’expression à gauche vaut null&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Forcer le déballage d’une valeur nullable&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Comparer deux objets par identité&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Déclarer une variable immuable&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 7

<QuizQuestion
  quiz-id="qcm1"
  :question-index="7"
  :total-questions="30"
  :slide-page="8"
  id="Kotlin_Q07_not_null"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Que peut-il se passer si l’on utilise !! sur une valeur qui vaut null ?"
  options-json="[{&quot;text&quot;:&quot;La valeur est remplacée par une chaîne vide&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Le compilateur convertit null en 0&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Le programme ignore l’expression&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Une NullPointerException est levée&quot;,&quot;weight&quot;:100}]"
  feedback=""
/>

---

# QCM 1 — Question 8

<QuizQuestion
  quiz-id="qcm1"
  :question-index="8"
  :total-questions="30"
  :slide-page="9"
  id="Kotlin_Q08_string_interpolation"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Quelle syntaxe insère la valeur de score dans une chaîne Kotlin ?"
  options-json="[{&quot;text&quot;:&quot;Score : #score&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Score : @score&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Score : &amp;score&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Score : $score&quot;,&quot;weight&quot;:100}]"
  feedback=""
/>

---

# QCM 1 — Question 9

<QuizQuestion
  quiz-id="qcm1"
  :question-index="9"
  :total-questions="30"
  :slide-page="10"
  id="Kotlin_Q09_array"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Quelle affirmation décrit correctement un Array Kotlin ?"
  options-json="[{&quot;text&quot;:&quot;Il est immuable et sa taille augmente automatiquement&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Il n’autorise pas l’accès par indice&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Il ne contient que des clés et des valeurs&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Il est mutable et sa taille est fixe&quot;,&quot;weight&quot;:100}]"
  feedback=""
/>

---

# QCM 1 — Question 10

<QuizQuestion
  quiz-id="qcm1"
  :question-index="10"
  :total-questions="30"
  :slide-page="11"
  id="Kotlin_Q10_intarray"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Que crée IntArray(5) ?"
  options-json="[{&quot;text&quot;:&quot;Un tableau de cinq String vides&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Une liste mutable de cinq Int initialisés à null&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Un tableau de cinq Int initialisés à 0&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Un intervalle allant de 0 à 5 inclus&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 11

<QuizQuestion
  quiz-id="qcm1"
  :question-index="11"
  :total-questions="30"
  :slide-page="12"
  id="Kotlin_Q11_listof"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Quelle fonction crée une liste en lecture seule à partir d’éléments ?"
  options-json="[{&quot;text&quot;:&quot;listOf&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;mapOf&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;setOf&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;mutableListOf&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 12

<QuizQuestion
  quiz-id="qcm1"
  :question-index="12"
  :total-questions="30"
  :slide-page="13"
  id="Kotlin_Q12_mutablelist"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Quelle déclaration crée une liste dont on peut ajouter ou supprimer des éléments ?"
  options-json="[{&quot;text&quot;:&quot;arrayOfNulls&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;sequenceOf&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;mutableListOf&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;listOf&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 13

<QuizQuestion
  quiz-id="qcm1"
  :question-index="13"
  :total-questions="30"
  :slide-page="14"
  id="Kotlin_Q13_set"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Quelle propriété caractérise un Set ?"
  options-json="[{&quot;text&quot;:&quot;Il associe toujours chaque élément à une clé&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Il accepte uniquement des nombres&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Il ne conserve pas plusieurs occurrences égales d’un élément&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Il impose que les éléments soient accessibles par indice&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 14

<QuizQuestion
  quiz-id="qcm1"
  :question-index="14"
  :total-questions="30"
  :slide-page="15"
  id="Kotlin_Q14_map"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Dans une Map, à quoi sert une clé ?"
  options-json="[{&quot;text&quot;:&quot;À rendre la collection mutable&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;À déterminer l’indice d’un élément dans un tableau&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;À identifier et retrouver la valeur associée&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;À stocker obligatoirement une fonction&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 15

<QuizQuestion
  quiz-id="qcm1"
  :question-index="15"
  :total-questions="30"
  :slide-page="16"
  id="Kotlin_Q15_range"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Dans l’expression 1..5, la borne 5 est-elle incluse ?"
  options-json="[{&quot;text&quot;:&quot;Oui&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Non&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 16

<QuizQuestion
  quiz-id="qcm1"
  :question-index="16"
  :total-questions="30"
  :slide-page="17"
  id="Kotlin_Q16_if_expression"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Quelle particularité du if Kotlin est soulignée dans le cours ?"
  options-json="[{&quot;text&quot;:&quot;Il peut renvoyer une valeur&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Il remplace uniquement les boucles for&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Il ne peut tester que des booléens nommés&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Il doit toujours être suivi d’un else&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 17

<QuizQuestion
  quiz-id="qcm1"
  :question-index="17"
  :total-questions="30"
  :slide-page="18"
  id="Kotlin_Q17_when"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Quel est l’usage principal de when ?"
  options-json="[{&quot;text&quot;:&quot;Créer une classe de données&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Lancer une coroutine avec résultat&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Répéter un bloc un nombre fixe de fois&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Exprimer plusieurs branches de sélection, notamment avec des valeurs ou des ranges&quot;,&quot;weight&quot;:100}]"
  feedback=""
/>

---

# QCM 1 — Question 18

<QuizQuestion
  quiz-id="qcm1"
  :question-index="18"
  :total-questions="30"
  :slide-page="19"
  id="Kotlin_Q18_for"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Sur quoi une boucle for Kotlin peut-elle itérer selon le cours ?"
  options-json="[{&quot;text&quot;:&quot;Uniquement un compteur déclaré avec var&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Uniquement les clés d’une Map&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Uniquement une chaîne de caractères&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Un range ou les éléments d’une collection&quot;,&quot;weight&quot;:100}]"
  feedback=""
/>

---

# QCM 1 — Question 19

<QuizQuestion
  quiz-id="qcm1"
  :question-index="19"
  :total-questions="30"
  :slide-page="20"
  id="Kotlin_Q19_repeat"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Quand repeat est-il particulièrement utile ?"
  options-json="[{&quot;text&quot;:&quot;Pour répéter un bloc un nombre fixé de fois sans avoir besoin de l’indice&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Pour parcourir les clés et valeurs d’une Map&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Pour créer une fonction anonyme&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Pour suspendre une coroutine jusqu’à un résultat&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 20

<QuizQuestion
  quiz-id="qcm1"
  :question-index="20"
  :total-questions="30"
  :slide-page="21"
  id="Kotlin_Q20_fun"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Quel mot-clé sert à déclarer une fonction Kotlin ?"
  options-json="[{&quot;text&quot;:&quot;function&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;def&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;fun&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;method&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 21

<QuizQuestion
  quiz-id="qcm1"
  :question-index="21"
  :total-questions="30"
  :slide-page="22"
  id="Kotlin_Q21_lambda"
  category="Le Langage Kotlin"
  type="matching"
  :is-html="false"
  prompt="Quelle forme représente une expression lambda Kotlin ?"
  options-json="{&quot;pairs&quot;:[{&quot;left&quot;:&quot;{ paramètres&quot;,&quot;right&quot;:&quot;corps }&quot;}],&quot;rightChoices&quot;:[&quot;corps }&quot;]}"
  feedback=""
/>

---

# QCM 1 — Question 22

<QuizQuestion
  quiz-id="qcm1"
  :question-index="22"
  :total-questions="30"
  :slide-page="23"
  id="Kotlin_Q22_it"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Dans une lambda à un seul paramètre, quel nom implicite peut remplacer ce paramètre ?"
  options-json="[{&quot;text&quot;:&quot;it&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;self&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;this&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;arg&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 23

<QuizQuestion
  quiz-id="qcm1"
  :question-index="23"
  :total-questions="30"
  :slide-page="24"
  id="Kotlin_Q23_hof"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Qu’est-ce qu’une fonction d’ordre supérieur (HOF) ?"
  options-json="[{&quot;text&quot;:&quot;Une fonction qui ne peut être appelée qu’une fois&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Une fonction qui retourne toujours Unit&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Une fonction déclarée obligatoirement dans une classe abstraite&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Une fonction qui prend une fonction en argument et/ou renvoie une fonction&quot;,&quot;weight&quot;:100}]"
  feedback=""
/>

---

# QCM 1 — Question 24

<QuizQuestion
  quiz-id="qcm1"
  :question-index="24"
  :total-questions="30"
  :slide-page="25"
  id="Kotlin_Q24_map_collection"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Que fait map lorsqu’on l’applique à une collection ?"
  options-json="[{&quot;text&quot;:&quot;Crée une nouvelle collection en transformant chaque élément avec une lambda&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Supprime les éléments qui ne satisfont pas une condition&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Trie la collection sans produire de résultat&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Applique une action et renvoie toujours Unit&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 25

<QuizQuestion
  quiz-id="qcm1"
  :question-index="25"
  :total-questions="30"
  :slide-page="26"
  id="Kotlin_Q25_filter"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Que renvoie filter sur une liste ?"
  options-json="[{&quot;text&quot;:&quot;Une nouvelle liste contenant les éléments qui satisfont le prédicat&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Un Pair contenant le premier et le dernier élément&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;La liste originale triée par indice&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Toujours une valeur de type Unit&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 26

<QuizQuestion
  quiz-id="qcm1"
  :question-index="26"
  :total-questions="30"
  :slide-page="27"
  id="Kotlin_Q26_data_class"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Quel est l’objectif principal d’une data class ?"
  options-json="[{&quot;text&quot;:&quot;Représenter des données et fournir automatiquement des méthodes comme toString, equals et copy&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Déclarer une fonction suspendable&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Définir un singleton global&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Empêcher toute création d’instance&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 27

<QuizQuestion
  quiz-id="qcm1"
  :question-index="27"
  :total-questions="30"
  :slide-page="28"
  id="Kotlin_Q27_open"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Quel mot-clé permet l’héritage d’une classe Kotlin qui est final par défaut ?"
  options-json="[{&quot;text&quot;:&quot;open&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;override&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;sealed&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;internal&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 28

<QuizQuestion
  quiz-id="qcm1"
  :question-index="28"
  :total-questions="30"
  :slide-page="29"
  id="Kotlin_Q28_object"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Quel mot-clé déclare directement un singleton Kotlin ?"
  options-json="[{&quot;text&quot;:&quot;object&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;companion&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;data&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;abstract&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 29

<QuizQuestion
  quiz-id="qcm1"
  :question-index="29"
  :total-questions="30"
  :slide-page="30"
  id="Kotlin_Q29_launch_async"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Quelle association est correcte pour les builders de coroutine ?"
  options-json="[{&quot;text&quot;:&quot;launch bloque jusqu’à la fin et async ne peut pas être annulé&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;launch et async renvoient tous deux une liste&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;launch renvoie un Job et async renvoie un Deferred avec un résultat&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;launch renvoie un Deferred et async renvoie toujours Unit&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 1 — Question 30

<QuizQuestion
  quiz-id="qcm1"
  :question-index="30"
  :total-questions="30"
  :slide-page="31"
  id="Kotlin_Q30_flow"
  category="Le Langage Kotlin"
  type="single"
  :is-html="false"
  prompt="Quelle affirmation décrit un Flow froid ?"
  options-json="[{&quot;text&quot;:&quot;Sa production recommence pour chaque nouvel observateur qui collecte le flux&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Il produit indépendamment de tout observateur, comme un flux chaud&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Il ne peut émettre qu’une seule valeur&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Il stocke toujours toutes ses valeurs en mémoire&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# Bilan & Note finale

<QuizSummary
  quiz-id="qcm1"
  :total-questions="30"
  questions-meta-json="[{&quot;index&quot;:1,&quot;id&quot;:&quot;Kotlin_Q01_val_var&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:2},{&quot;index&quot;:2,&quot;id&quot;:&quot;Kotlin_Q02_var&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:3},{&quot;index&quot;:3,&quot;id&quot;:&quot;Kotlin_Q03_inference&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:4},{&quot;index&quot;:4,&quot;id&quot;:&quot;Kotlin_Q04_nullable&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:5},{&quot;index&quot;:5,&quot;id&quot;:&quot;Kotlin_Q05_safe_call&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:6},{&quot;index&quot;:6,&quot;id&quot;:&quot;Kotlin_Q06_elvis&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:7},{&quot;index&quot;:7,&quot;id&quot;:&quot;Kotlin_Q07_not_null&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:8},{&quot;index&quot;:8,&quot;id&quot;:&quot;Kotlin_Q08_string_interpolation&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:9},{&quot;index&quot;:9,&quot;id&quot;:&quot;Kotlin_Q09_array&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:10},{&quot;index&quot;:10,&quot;id&quot;:&quot;Kotlin_Q10_intarray&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:11},{&quot;index&quot;:11,&quot;id&quot;:&quot;Kotlin_Q11_listof&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:12},{&quot;index&quot;:12,&quot;id&quot;:&quot;Kotlin_Q12_mutablelist&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:13},{&quot;index&quot;:13,&quot;id&quot;:&quot;Kotlin_Q13_set&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:14},{&quot;index&quot;:14,&quot;id&quot;:&quot;Kotlin_Q14_map&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:15},{&quot;index&quot;:15,&quot;id&quot;:&quot;Kotlin_Q15_range&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:16},{&quot;index&quot;:16,&quot;id&quot;:&quot;Kotlin_Q16_if_expression&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:17},{&quot;index&quot;:17,&quot;id&quot;:&quot;Kotlin_Q17_when&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:18},{&quot;index&quot;:18,&quot;id&quot;:&quot;Kotlin_Q18_for&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:19},{&quot;index&quot;:19,&quot;id&quot;:&quot;Kotlin_Q19_repeat&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:20},{&quot;index&quot;:20,&quot;id&quot;:&quot;Kotlin_Q20_fun&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:21},{&quot;index&quot;:21,&quot;id&quot;:&quot;Kotlin_Q21_lambda&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:22},{&quot;index&quot;:22,&quot;id&quot;:&quot;Kotlin_Q22_it&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:23},{&quot;index&quot;:23,&quot;id&quot;:&quot;Kotlin_Q23_hof&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:24},{&quot;index&quot;:24,&quot;id&quot;:&quot;Kotlin_Q24_map_collection&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:25},{&quot;index&quot;:25,&quot;id&quot;:&quot;Kotlin_Q25_filter&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:26},{&quot;index&quot;:26,&quot;id&quot;:&quot;Kotlin_Q26_data_class&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:27},{&quot;index&quot;:27,&quot;id&quot;:&quot;Kotlin_Q27_open&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:28},{&quot;index&quot;:28,&quot;id&quot;:&quot;Kotlin_Q28_object&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:29},{&quot;index&quot;:29,&quot;id&quot;:&quot;Kotlin_Q29_launch_async&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:30},{&quot;index&quot;:30,&quot;id&quot;:&quot;Kotlin_Q30_flow&quot;,&quot;category&quot;:&quot;Le Langage Kotlin&quot;,&quot;slidePage&quot;:31}]"
/>
