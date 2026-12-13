---
favicon: ./assets/favicon.svg
theme: slidev-theme-mobileai
title: Programmation Mobile et IA — Le Langage Kotlin
titleTemplate: "%s — MIAGE Nice"
author: Leo Donati
info: |
  ## Programmation Mobile et IA — Le Langage Kotlin
  Cours M2 MIAGE (2026-2027) — Université Côte d'Azur / DS4H
  Par **Leo Donati**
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
hideInToc: true
---

<div class="cover-hero">
  <h1 class="cover-title">
    Programmation Mobile et IA<br />
    Le Langage Kotlin
  </h1>
  <div class="cover-meta">
    <div class="miage">MIAGE</div>
    <div class="year">2026-2027</div>
    <div class="author">Leo Donati</div>
  </div>
  <img src="./assets/kotlin-3d-cube.png" alt="Kotlin 3D Cube" class="cover-cube" />
</div>

---
title: "Kotlin"
level: 1
---

# Développement Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 1 : Le langage Kotlin</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '1.'">
    <h3>1. Kotlin</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Hello World"
level: 2
---

# Hello World en Kotlin

<div class="max-w-150 mx-auto flex flex-col gap-3 mt-2">

```kotlin
fun main() {
    println("Hello, World!")
}
```

```shell
kotlinc helloWorld.kt -include-runtime -d helloWorld.jar
java -jar helloWorld.jar
```

</div>

---
title: "Kotlin Notebook"
level: 2
---

# Kotlin notebook

<div class="flex justify-center mt-1">
  <img src="./assets/kotlin-notebook.png" alt="Kotlin Notebook dans IntelliJ IDEA" class="ppt-img-card !max-h-92" />
</div>

---
title: "Kotlin playground"
level: 2
---

# Playground kotlin dans le navigateur

<div class="mb-3">
  <a href="https://play.kotlinlang.org/" target="_blank" rel="noopener noreferrer">https://play.kotlinlang.org/</a>
</div>

<div class="flex justify-center">
  <img src="./assets/kotlin-playground.png" alt="Kotlin Playground dans le navigateur" class="ppt-img-card !max-h-72" />
</div>

---
title: "Variables et types"
level: 1
---

# Développement Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 1 : Le langage Kotlin</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '2.'">
    <h3>2. Variables et types</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Mutabilité/Immuabilité"
level: 2
---

# Déclaration d’une variable

<div class="ppt-cols-equal mt-2">
<div>

- <span class="ppt-red">Immuable</span> avec **`val`**

```kotlin
val a : Int
val b = 3
a = 2 * b
// a et b ne peuvent plus changer
// de valeur (ni de type)
```

</div>
<div>

- <span class="ppt-red">Mutable</span> avec **`var`**

```kotlin
var x : Double
var y = 3.0
x = 2 * y
// x et y peuvent changer
// de valeur mais pas de type
y = 2.1
x = 3 * y
```

</div>
</div>

---
title: "Inférence de type"
level: 2
---

# Inférence de type

<div class="ppt-cols">
<div>

- Le langage déduit le type de la variable du contexte si possible
  - Lors d’une affectation
  - D’après la valeur de retour d’une fonction
  - D’après les arguments d’une fonction

</div>
<div>

```kotlin
val s = "Bonjour"
// le type de s est String
var b = s[0] == 'B'
// le type de b est Boolean et vaut True
```

</div>
</div>

---
title: "Types primitifs"
level: 3
---

# Types primitifs

<div class="ppt-cols">
<div>

- **Int** : entier sur 32 bits
- **Long** : entier long sur 64 bits
- **Short** : entier court sur 16 bits
- **Byte** : octet (8 bits)
- **Float** : flottant sur 32 bits
- **Double** : double sur 64 bits
- **Char** : caractère Unicode (16 bits)
- **Boolean** : booléen (8 bits)

</div>
<div>

- Type **Unit**

```kotlin
val x = 3.5.plus(4.5).times(2)
val y = println(x)
println(y)
// x vaut 16.0
// y vaut kotlin.Unit
```

</div>
</div>

---
title: "String"
level: 2
---

# String

<div class="ppt-cols">
<div>

- Les `String` sont des chaînes de caractères Unicode
  - Immuables
  - Peuvent contenir des escape chars comme « `\n` »
  - Peuvent être définies sur plusieurs lignes avec les triples guillemets
- Méthodes innombrables pour travailler sur les chaînes

</div>
<div class="code-sm">

```kotlin
val chaine = """
    Bonjour,
    Je suis une chaîne de caractères
    sur plusieurs lignes.
"""
// extraire les mots de la chaîne
val mots = chaine.split(" ", "\n")
```

</div>
</div>

---
title: "Interpolation et concaténation"
level: 3
---

# Interpolation et concaténation

- **La concaténation** de chaînes se fait avec l’opérateur `+`
- **L’interpolation** est le fait d’inclure la valeur d’une variable dans la chaîne en la convertissant
  - Se fait avec <span class="ppt-red">`${var}`</span>

<div class="mt-3 max-w-180">

```kotlin
println("la variable x vaut ${x}" + " et la variable y = ${y}")
//la variable x vaut 16.0et la variable y = kotlin.Unit
println("la longueur de chaine est ${chaine.length}")
//la longueur de chaine est 77
```

</div>

---
title: "Null Safety"
level: 2
---

# Types nullables

<div class="ppt-cols">
<div class="text-[0.98rem]">

- **Null safety**
  - Par défaut dans Kotlin une variable ne peut pas être `null`
  - On peut spécifier qu’une variable est d’un type nullable avec `Type?`
  - On peut tester pour `null` avec le *Elvis Operator*
  - On peut gérer des appels de fonctions qui renvoient `null` de façon sûre
    - Avec `?.` : *safe call operator*  
    - Avec `!!` : *not-null assertion operator*

L'**opérateur d'appel sûr** renvoie forcément un type nullable.

</div>
<div class="code-sm">

```kotlin
var nomClient: String?
var prenom: String?
nomClient = "Leo Donati"
prenom = nomClient?.split(" ")?.get(0)
println(prenom)
nomClient = null
prenom = nomClient?.split(" ")?.get(0)
println(prenom)
```

</div>

</div>

---
title: "Opérateur !!"
level: 3
---

# Opérateur !!

<div class="ppt-cols-wide-code">
<div>

- On utilise **l'opérateur d'assertion non nulle** sur un type nullable ou une méthode qui peut renvoyer `null` lorsqu’on est <span class="ppt-red">sûrs que null ne peut pas arriver</span> !
- Risque :
  - En cas de `null` il y a une exception de type `NullPointerException` qui est levée
  - Réservé à des cas exceptionnels

</div>
<div class="code-sm">

```kotlin
val nomClient: String? = "Leo Donati"
val len = nomClient!!.length
// len est de type Int et vaut 10
// val len = nomClient.length pas accepté à cause de la Null Safety
```

</div>
</div>

---
title: "Opérateur Elvis ?:"
level: 3
---

# Opérateur Elvis ?:

<div class="ppt-cols items-center">
<div>
  <div class="flex justify-center mb-3">
    <img src="./assets/elvis-operator.png" alt="Elvis Operator ?:" class="h-38 w-auto ppt-diagram-light" />
  </div>

- L’opérateur `?:` appelé *Elvis Operator* permet de gérer le cas particulier où une variable nullable est `null` en proposant une valeur alternative

</div>
<div class="code-sm">

```kotlin
var nomClient: String?
var prenom: String
nomClient = null
prenom = nomClient?.split(" ")?.get(0) ?: "Inconnu"
print(prenom)
```

</div>
</div>

---
title: "Smart Casts"
level: 2
---

# Smart Casts et vérification de type

<div class="ppt-cols-wide-code">
<div>

- **`is` / `!is`** vérifie le type à l’exécution
- **Smart Cast** : après un test `is` (ou `!= null`), le compilateur convertit automatiquement la variable sans cast explicite
- **`as?`** effectue un cast sûr qui renvoie `null` en cas d’échec (contrairement à `as` qui lève une `ClassCastException`)

</div>
<div class="code-sm">

```kotlin
fun afficherLongueur(obj: Any?) {
    if (obj is String) {
        // Smart cast automatique en String !
        println("Longueur : ${obj.length}")
    }
    val nombre: Int? = obj as? Int
    println(nombre ?: "Pas un entier")
}
```

</div>
</div>

---
title: "Tableaux et Collections"
level: 1
---

# Développement Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 1 : Le langage Kotlin</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '3.'">
    <h3>3. Tableaux et Collections</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Tableaux : Arrays"
level: 2
---

# Arrays

- Les `Array` sont utilisés pour stocker des éléments accessibles via leur indice
  - Ils sont toujours mutables mais leur taille est fixe
  - Les types des éléments peuvent être différents
- Optimal pour
  - Des recherches
  - Des ordonnancements
  - Automatiser des tâches sur les éléments
- L’opérateur `+` concatène les `Array`

---
title: "Création d’un tableau"
level: 3
---

# Création d’un tableau

- On peut créer un tableau
  - pré-rempli :
    - `arrayOf(3, 1, 4, 1, 5, 9)` -> le type contenu est `Any`
  - Rempli de `null` : `arrayOfNulls<String>(5)` -> pour stocker 5 `String?`
  - En utilisant un constructeur avec un type spécifique
    - `IntArray(5)` -> tableau de 5 `Int` initialisé avec des `0`
    - `intArrayOf(3, 1, 4, 1, 5, 9)` -> tableau de 6 `Int`
- Tableau bidimensionnel :
  - C’est un tableau de tableaux
  - `val matrix = Array(6) { intArray(4) }` -> définit une matrice 6 × 4 de zéros

---
title: "Exemple d’array"
level: 3
---

# Exemple d’array

<div class="max-w-175 mx-auto mt-2 code-sm">

```kotlin
val tableau = arrayOf("Julien", 34, 3.14)
println(java.util.Arrays.toString(tableau))
tableau[0] = -1
//le type de tableau est Array<Any>
val personnes: Array<String> = arrayOf("Leo", "Marc")
personnes[0] = "Emma"
//le type de personnes est spécifié
val tab = intArrayOf(1, 3, 5)
tab[0] = 2
println(java.util.Arrays.toString(tab))
//le type de tab est IntArray
```

</div>

---
title: "Collections : List, Set et Map"
level: 2
---

# Collections

<div class="ppt-cols-equal">
<div>

- Contrairement aux tableaux qui ont une taille fixe prédéterminée, les objets de type `Collection` sont dynamiques
- Type `Collection`
  - `List` : listes
  - `Set` : ensembles
  - `Map` : dictionnaires

</div>
<div>

- Chaque type existe en version immuable (par défaut) et en version mutable.
- La philosophie de Kotlin donne la préférence aux objets immuables
  - Plus sûrs
  - Plus faciles à tester et à suivre
  - Moins source d’erreur

</div>
</div>

---
title: "Listes"
level: 3
---

# Listes

- Les listes sont des collections ordonnées d’éléments de même type
- Chaque élément peut apparaître plus d’une fois à des endroits différents
- On peut accéder aux éléments de la liste par leur index qui commence à `0`

---
title: "Listes immuables"
level: 3
---

# Listes immuables

- On crée une liste immuable avec la commande `listOf` suivie par les éléments de la liste
- Le type déduit est `List<T>` où `T` est le type des éléments

<div class="max-w-170 mx-auto mt-3">

```kotlin
val profs = listOf("Leo", "Michel", "Michel", "Michel", "Greg")
print(profs)
print(profs.size)   // 5
print(profs[0])     // Leo
print(profs.indexOf("Michel")) // 1
```

</div>

---
title: "Listes mutables"
level: 3
---

# Listes mutables

- On crée une liste mutable avec `mutableListOf`
- Les éléments peuvent être modifiés, effacés et de nouveaux éléments peuvent être insérés

<div class="max-w-165 mx-auto mt-3">

```kotlin
val etudiants = mutableListOf("Julien", "Khalid", "Emma")
etudiants.add("Christophe")
etudiants.remove("Julien")
etudiants[0] = "Sofiane"
print(etudiants)
//[Sofiane, Emma, Christophe]
```

</div>

---
title: "Ensembles"
level: 3
---

# Ensembles

- Le type `Set` permet de définir les ensembles
  - Des collections non ordonnées d’objets qui ne peuvent apparaître qu’en un seul exemplaire : `val A = setOf(1, 2, 3, 1, 1)`
  - Le type `Set` est immuable mais il existe la version `MutableSet`
  - Les opérations ensemblistes sont implémentées

<div class="max-w-165 mx-auto mt-3">

```kotlin
val petits_entiers = mutableSetOf(1, 2, 3, 1, 1)
println(petits_entiers.size)
//3
```

</div>

---
title: "Dictionnaires"
level: 3
---

# Dictionnaires

<div class="text-[0.98rem]">

- Les types `Map` et `MutableMap` permettent de stocker des éléments sous la forme d’une paire clé-valeur :
  - La clé est utilisée comme identifiant : ce peut être n’importe quel type pourvu d’une fonction de hachage
  - Le type de valeur est quelconque
- Déclaration d’un `Map`
  - `val dict = mapOf("Leo" to "Prof", "Emma" to "Student")`
- Méthodes :
  - `keys` renvoie un `Set` avec l’ensemble des clés du dictionnaire
  - En connaissant la clé on récupère la valeur avec `dict[clé]`
  - Pour les `Map` nullables on utilise plutôt `getOrDefault` ou `getOrElse`
  - `put` permet d’ajouter une entrée dans une `MutableMap`

</div>

---
title: "Pair"
level: 2
---

# Pair

<div class="ppt-cols">
<div>

- Le type `Pair` représente un couple générique de deux valeurs
  - Les deux types des membres du couple sont libres
  - `first` donne accès au premier
  - `second` au deuxième
  - `toList` convertit la paire en une liste
  - Une paire est immuable
- Il existe aussi le type `Triple`

</div>
<div class="code-sm">

```kotlin
var exemple = Pair("leo", 1.73 )
// le type est Pair<String, Double>
val (nom, hauteur) = exemple
print("${nom} mesure ${hauteur} cm")
```

</div>
</div>

---
title: "Range"
level: 2
---

# Range

<div class="ppt-cols">
<div>

- Un `range` permet de définir un intervalle borné de valeurs contiguës de types comparables
  - `first` -> `last`
  - Avec `..` le dernier élément est **inclus**
  - Avec `..<` le dernier est exclu
- Utilisation
  - Dans les boucles *for*, *when*
  - Dans des tests d’appartenance
  - Méthode *random* renvoie un élément aléatoire de l’intervalle

</div>
<div>

```kotlin
val exRange = 1..100
print(exRange.first) //1
print(exRange.last) //100
print(55 in exRange) //true
for (i in exRange)
    print(i)
```

</div>
</div>

---
title: "Séquences"
level: 2
---

# Séquences

<div class="ppt-cols-equal">
<div>

- Les types `Sequence` et `MutableSequence` permettent de gérer des espèces de listes avec une gestion différente des opérations que l’on y applique
- Mieux optimisé que les listes lorsqu’on utilise des opérations en cascade

</div>
<div>

- La totalité de la séquence n’est jamais chargée complètement en mémoire mais seulement élément par élément quand c’est nécessaire
- `asSequence()` transforme une collection en séquence

</div>
</div>

---
title: "Programmation Itérative"
level: 1
---

# Développement Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 1 : Le langage Kotlin</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '4.'">
    <h3>4. Programmation Itérative</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "if"
level: 2
---

# if

<div class="ppt-cols">
<div>

- Le **if** de Kotlin est classique <span class="ppt-red">sauf qu’il renvoie une valeur</span> :
  - Sa valeur est la valeur de la dernière expression évaluée dans le bloc `if` ou dans le `else`

</div>
<div class="code-sm">

```kotlin
var x = 5
val y =
    if (x > 5) {
        x += 1
        x*x
    }
    else {
        x -= 1
        x*x
    }
// y vaut 16 et x vaut 4
```

</div>
</div>

---
title: "when"
level: 2
---

# when

<div class="ppt-cols">
<div>

- Permet de remplacer de façon élégante une série de `if`/`else`
- Ressemble un peu à un `switch` mais en plus simple
- On peut mettre
  - Des valeurs fixes
  - Des ranges

</div>
<div class="code-sm">

```kotlin
val note = 13
val resultat =
    when (note) {
        in 0..<10 -> "Insuffisant"
        in 10..<12 -> "Passable"
        in 12..<14 -> "Mention AB"
        in 14..<16 -> "Mention Bien"
        else -> "Mention TB"
    }
```

</div>
</div>

---
title: "for"
level: 2
---

# for

<div class="ppt-cols-equal code-sm">
<div>

- Le **for** en Kotlin doit itérer sur un range ou sur les éléments d’une collection

```kotlin
for (x in 1..10 step 2) {
    print(x)
}
println()
for (x in 9 downTo 0 step 3) {
    print(x)
}
```

</div>
<div>

- On peut itérer sur l’élément et sur l’index d’une collection

```kotlin
val pets = arrayOf("dog", "cat", "canary")
for (element in pets) {
    print(element + " ")
}
```

```kotlin
for ((index, element) in pets.withIndex()) {
    println("Item at $index is $element\n")
}
```

</div>
</div>

---
title: "repeat"
level: 2
---

# repeat

<div class="ppt-cols">
<div>

- Permet de répéter un bloc de code un nombre fixé de fois
  - Espèce de `for` simplifié lorsqu’on n’a pas besoin de l’indice de boucle

</div>
<div>

```kotlin
var x = 2
repeat(3) {
    x = x*x
}
// x vaut 256
```

</div>
</div>

---
title: "Exceptions"
level: 2
---

# Exceptions : `try/catch` et `Result`

<div class="ppt-cols-wide-code">
<div>

- En Kotlin, `try / catch` est une **expression** qui peut renvoyer une valeur (pas d’exceptions vérifiées comme en Java)
- **`runCatching { ... }`** encapsule le résultat dans un `Result<T>` (succès ou échec), très utilisé pour les appels réseau ou l’I/O

</div>
<div class="code-xs">

```kotlin
val port: Int = try {
    "8080".toInt()
} catch (e: NumberFormatException) {
    80
}

val resultat: Result<Int> = runCatching { "abc".toInt() }
val valeur = resultat.getOrElse { 0 }
```

</div>
</div>

---
title: "Programmation Fonctionnelle"
level: 1
---

# Développement Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 1 : Le langage Kotlin</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '5.'">
    <h3>5. Programmation Fonctionnelle</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Définition d’une fonction"
level: 2
---

# Fonctions

<div class="ppt-cols-wide-code">
<div>

- On définit une fonction avec le mot-clé **fun**
- Les arguments peuvent
  - Être nommés
  - Avoir des valeurs par défaut
  - Requis si pas de valeur par défaut
- Valeur de retour
  - `Unit` si pas de commande `return`

</div>
<div class="code-sm">

```kotlin
fun bonjour(qui : String = "tout le monde") : String {
    return "Bonjour ${qui}"
}
bonjour()           // => Bonjour tout le monde
bonjour("Leo")      // => Bonjour Leo
bonjour(qui = "Toi")// => Bonjour Toi
```

</div>
</div>

---
title: "Arguments nommés"
level: 3
---

# Arguments nommés

<div class="ppt-cols-wide-code">
<div>

- Il est conseillé que les arguments qui ont une valeur par défaut aient des noms clairs (en *camelCase*) qui expliquent leur usage
- Dans la définition on place d’abord les arguments positionnels requis et ensuite les arguments nommés optionnels

</div>
<div class="code-sm">

```kotlin
fun dites(message: String, à: String = "tout le monde") {
    println(message + " " + à)
}
dites("Bonjour")    // => Bonjour tout le monde
dites("Au revoir", à = "Leo") // => Au revoir Leo
```

</div>
</div>

---
title: "Fonctions compactes"
level: 3
---

# Fonctions compactes

<div class="ppt-cols">
<div>

- L’écriture compacte consiste à remplacer le code entre `{……}` par un `=` qui donne le résultat de l’appel
  - Possible lorsqu’il y a une seule expression dans le corps de la fonction

</div>
<div class="code-sm flex flex-col gap-2">

```kotlin
fun somme(a: Int, b: Int) = a + b
// Le type de retour est Int
// la fonction est de type (Int, Int) -> Int
val resultat = somme(2, 3) // resultat vaut 5
```

```kotlin
fun pgcd(a: Int, b: Int) : Int =
    if (b == 0) a
    else pgcd(b, a % b)

val resultat = pgcd(12, 18) // resultat vaut 6
```

</div>
</div>

---
title: "Expression lambda"
level: 2
---

# Expression lambda

- Les expressions lambda sont des expressions qui représentent des fonctions qui n’ont pas de noms : fonctions anonymes
- Syntaxe : `{ params -> body }`

<div class="flex justify-center my-2">
  <img src="./assets/lambda-syntax.png" alt="Lambda Syntax" class="h-46 w-auto ppt-diagram-light" />
</div>

- Si l’expression lambda a un seul argument alors il peut être omis et remplacé par le mot-clé **it**

---
title: "Langage fonctionnel"
level: 3
---

# Langage fonctionnel

- Dans Kotlin les fonctions sont des objets de première classe :
  - On peut les passer en argument à d’autres fonctions
  - On peut les utiliser comme valeur de retour
  - On peut stocker des fonctions dans des structures de données

<div class="max-w-170 mx-auto mt-1 code-sm">

```kotlin
typealias FonctionReelle = (Double) -> Double

fun main() {
    val f : FonctionReelle = { x -> x*x + 1 }
    val g : FonctionReelle = { it * it - 1 }

    val tab : Array<FonctionReelle> = arrayOf(f, g, ::sin, ::cos, ::tan)
    for (fonction in tab) {
        println(fonction(0.0))
    }
}
```

</div>

---
title: "Fonctions de niveau supérieur (HOF)"
level: 2
---

# Fonction de niveau supérieur

- Les *higher-order functions (HOF)* sont des fonctions de fonction :
  - des fonctions Kotlin qui prennent comme argument des fonctions et/ou renvoient des fonctions comme valeur de retour
- Utiles :
  - pour travailler avec des collections
  - en IHM gérer des actions sur des composants
  - appliquer des patterns de type stratégie


<div class="ppt-cols-equal code-sm mt-2">
<div>

```kotlin
fun applique(val: Int, fonction: (Int)->Int) : Int 
  = fonction(val)

fun compose(
    f1: (Int)->Int, 
    f2: (Int)->Int
  ) : (Int)->Int 
  =  
  x -> f1(f2(x))
```

</div>
<div>

```kotlin
fun main() {
  val a = 5
  val affine : (Int)->Int = {3*it + 5}
  val cube : (Int)->Int = {it * it *it}

  println(applique(a, cube)) // -> 125
  val g = compose(affine, cube)
  println(applique(a, g)) // -> 380
}
```

</div>
</div>

---
title: "Trailing lambda"
level: 3
---

# Trailing lambda

- Lorsque le dernier argument d’une fonction est une fonction, et que l’on veut lui passer une fonction lambda, alors on a le droit d’écrire le code de la lambda à l’extérieur des parenthèses qui donnent les autres arguments de la fonction


<div class="ppt-cols-equal code-sm mt-2">
<div>
Trailing lambda avec l'exmple précédent :

```kotlin
val a = applique(23) {
  x -> 3*x*x - 2*x + 7
}

val test = applique(-1) {
  compose(affine) {
    it*it
  }
}
```

</div>
<div>
Dans build.gradle.kts :

```kotlin
plugins {
    alias(libs.plugins.kotlin.jvm)
    application
}

repositories {
    mavenCentral()
}

dependencies {
    testImplementation(libs.kotest.runner)
}

kotlin {
    jvmToolchain(21)
}

application {
    mainClass.set("unica.miage.ia2.KoNet.MainKt")
}
```

</div>
</div>

---
title: "Closures et capture de variables"
level: 3
---

# Closures et capture de variables

- Une **closure** (fermeture) est une lambda qui embarque son **environnement lexical** : elle accède aux variables de sa portée englobante, même après la fin de l’appel qui l’a créée.
- **Capturer une variable** signifie que la lambda référence une variable définie en dehors de son corps.


<div class="ppt-cols-equal code-sm mt-2">
<div>

```kotlin
// Capture d'une val (lecture seule)
fun makeMultiplier(factor: Int): (Int) -> Int {
    val offset = 1
    return { x -> x * factor + offset }
}

val f = makeMultiplier(3)
println(f(4)) // => 13
```

</div>
<div>

```kotlin
// Capture et modification d'une var
fun makeCounter(): () -> Int {
    var count = 0
    return { ++count }
}

val next = makeCounter()
println(next()) // => 1
println(next()) // => 2
```

</div>
</div>

---
title: "Lambda et collections"
level: 2
---

# Lambda et collection

- Les expressions lambda sont utilisées pour initialiser des tableaux ou des collections.
- Il y a toutes sortes de fonctions de niveau supérieur qui s’appliquent à des collections ou à des séquences :
  - filtrage : *filter*
  - application : *map*
  - parcours : *forEach*
  - tri : *sort*
- On verra aussi les **fonctions de portée** qui utilisent les expressions lambda

---
title: "Filtrage des listes"
level: 3
---

# Filtrage des listes

- La méthode *filter* du type **List** permet de créer une nouvelle liste qui ne contient que les éléments qui passent le filtre
  - utilise des lambda
- Le filtrage peut être :
  - **Lazy** : il n’a lieu que quand on veut vraiment lire le résultat (au runtime)
  - **Eager** : il a lieu tout de suite (par défaut)

<div class="max-w-150 mx-auto mt-3">

```kotlin
val books = listOf("nature", "biology", "birds")
println(books.filter { it[0] == 'b' })
```

</div>

---
title: "Filtres paresseux"
level: 3
---

# Filtres paresseux

- Pour mettre en place un filtrage paresseux on passe par des séquences qui permettent l’évaluation paresseuse des éléments d’une collection

<div class="max-w-170 mx-auto mt-4">

```kotlin
val instruments = listOf("viola", "cello", "violin")
val filtered = instruments.asSequence().filter { it[0] == 'v'})
val newList = filtered.toList()
```

</div>

---
title: "map"
level: 3
---

# map

- La méthode *map* prend une expression lambda qui transforme l’élément courant et renvoie l’objet transformé.
- Si on l’applique sur une collection, elle va renvoyer une nouvelle collection obtenue en appliquant l’expression lambda à chaque élément de la collection originale
- La méthode *mapIndexed* utilise une expression lambda avec un couple `(indice, élément)`

---
title: "forEach"
level: 3
---

# forEach

<div class="ppt-cols-wide-code">
<div>

- La méthode `forEach` applique l’expression lambda passée en paramètre à chaque élément de la collection
- Renvoie `Unit`

</div>
<div class="code-sm">

```kotlin {lines:false}
data class Etudiant(val nom: String, val note: Double)

fun main() {
    val etudiants = listOf(
        Etudiant("Alice", 14.5),
        Etudiant("Bob", 9.0),
        Etudiant("Chloé", 17.0)
    )

    println("Liste des étudiants et leurs notes :")
    etudiants.forEach { e ->
        println("${e.nom} a eu ${e.note}")
    }
}
```

</div>
</div>

---
title: "Ordonnancement"
level: 3
---

# Ordonnancement

<div class="ppt-cols-wide-code">
<div>

- *sortedBy* réordonne une collection en utilisant l’expression lambda pour décider le critère de rangement

</div>
<div class="code-sm">

```kotlin {lines:false}
package uca.miage.donati.kotlin.td1.exo1

data class Etudiant(val nom: String, val note: Double)

fun main() {
    val etudiants = listOf(
        Etudiant("Alice", 14.5),
        Etudiant("Bob", 9.0),
        Etudiant("Chloé", 17.0)
    )

    val listeOrdonnée = etudiants.sortedBy { it.note }
    print(listeOrdonnée)
}
```

</div>
</div>

---
title: "zipping"
level: 3
---

# zipping

<div class="ppt-cols-wide-code">
<div>

- La méthode *zip* construit une liste de `Pair` en parcourant les éléments de deux listes
- Il s’arrête sur la plus courte des deux listes

</div>
<div class="code-sm">

```kotlin {lines:false}
package uca.miage.donati.kotlin.td1.exo1

data class Etudiant(val nom: String, val note: Double)

fun main() {
    val noms = listOf("Alice", "Bob", "Chloé")
    val notes = listOf(14, 9, 17)

    val paires = noms.zip(notes)

    println(paires)
// [(Alice, 14), (Bob, 9), (Chloé, 17)]
}
```

</div>
</div>

---
title: "fold"
level: 3
---

# fold

<div class="ppt-cols-wide-code">
<div class="text-[0.98rem]">

- *fold* est une HOF qui crée un accumulateur mutable qui est mis à jour à chaque élément de la collection et renvoie une valeur
- L’expression lambda en argument a deux variables :
  - l’accumulateur
  - la valeur courante
- Il existe aussi :
  - `foldRight`
  - `foldIndexed`

</div>
<div class="code-sm">

```kotlin
val maListe = listOf(1, 2, 3, 4, 5)
val moyenne = maListe.sum() / maListe.size.toDouble()
val ecartType = maListe
    .fold(0.0) { acc, n -> acc + (n - moyenne).let { it * it } }
        .let { Math.sqrt(it) }
println("Moyenne = $moyenne et écart-type = $ecartType")
```

</div>
</div>

---
title: "Autres méthodes sur les collections"
level: 3
---

# Autres méthodes sur les collections

<div class="ppt-cols-equal">
<div>

- `partition` : pour diviser une collection en deux selon un critère
- `groupBy` : pour regrouper des éléments d’une collection
- `min`, `max`, `average`
- `count`, `sum`, `sumBy`

</div>
<div>

- Pour sélectionner des éléments d’une collection ou d’une séquence
  - `take`
  - `takeLast`
  - `takeWhile`
  - `first`, `last`, `firstOrNull`, `lastOrNull`
  - `find`
  - `random`

</div>
</div>

---
title: "Programmation Objet"
level: 1
---

# Développement Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 1 : Le langage Kotlin</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right text-[0.92rem]" style="--chapter: '6.'">
    <h3>6. Programmation Objet</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Classes et objets"
level: 2
---

# Classes et objets

- Comme en Java il y a des classes dont on crée des instances qui sont des objets, il y a des classes abstraites et des interfaces.
  - Héritage simple
  - Implémentation de plusieurs interfaces
- Ce qui est simplifié
  - La syntaxe des constructeurs, des accesseurs
- Ce qui est ajouté
  - Les data classes
- Ce qu’il n’y a plus
  - Méthodes statiques

---
title: "Visibilité"
level: 3
---

# Visibilité

<div class="text-[0.98rem]">

- Les classes, les méthodes, les attributs et les propriétés ont une propriété de visibilité comme dans Java
  - `public`
  - `private`
  - `protected`
- Il y a en plus `internal` qui spécifie la visibilité au module
- Dans Kotlin la visibilité par défaut est `public` pour tout
- Pour les fonctions en dehors d’une classe :
  - **Public** : visible partout
  - **Private** : visible dans le même fichier
  - **Internal** : visible dans le même module

</div>

---
title: "Définir une classe"
level: 3
---

# Définir une classe

<div class="ppt-cols">
<div>

- Syntaxe typique
  - Le constructeur principal est défini dans l’en-tête de la classe
  - Les attributs sont marqués `val` ou `var`
  - Peuvent avoir des valeurs par défaut
  - Les méthodes sont des fonctions internes à la classe qui ont accès aux attributs

</div>
<div class="code-sm">

```kotlin
class Pizza(
    val name: String,
    val prix: Double
    ) {
    fun print() {
        println("Pizza $name : $prix")
    }
}

val myPizza = Pizza("4 fromages", 12.5)
myPizza.print() // => Pizza 4 fromages : 12.5
```

</div>
</div>

---
title: "Constructeurs"
level: 2
---

# initialiseur

<div class="ppt-cols">
<div>

- Les arguments du constructeur sans `val` ou `var` sont passés au constructeur et à l’initialiseur
  - Mais ils n’existent plus dans l’objet
- Le bloc `init` peut être utile pour mettre en place un travail d’initialisation de l’objet

</div>
<div class="code-xs">

```kotlin
class Personne(
    nom: String,
    prenom: String,
    val age: Int
    ) {
        val fullName = "$prenom $nom"
        init {
            println("Création de la personne $nom $prenom")
        }
        fun print() {
            println("$fullName, $age ans")
        }
}

val p = Personne("Doe", "John", 30)
//Création de la personne Doe John
p.print() 
// => John Doe, 30 ans
```

</div>
</div>

---
title: "Constructeur secondaire"
level: 3
---

# Constructeur secondaire

- On peut ajouter autant de constructeurs secondaires que l’on veut qui doivent appeler le constructeur primaire avec `this`
- Syntaxe
  - `constructor(args) : this(something) { … du code }`

<div class="max-w-185 mx-auto mt-1 code-xs">

```kotlin
class Circle(val radius:Double) {
    constructor(name:String) : this(1.0)
    constructor(diameter:Int) : this(diameter / 2.0) {
        println(" in diameter constructor")
    }
    init {
        println("Area: ${Math.PI * radius * radius}")
    }
}
val c = Circle(2.0)      // Area: 12.566370614359172
val c2 = Circle("circle")// Area: 3.141592653589793
val c3 = Circle(diameter = 4)  // Area: 12.566370614359172 in diameter constructor
```

</div>

---
title: "Propriétés"
level: 3
---

# Propriétés

<div class="text-[0.95rem] mb-1">

- Les propriétés sont des valeurs que l’on peut lire ou écrire à partir d’une instance (reliées aux attributs de l’instance)
- On peut surcharger leurs accesseurs et mutateurs (si `var`)

</div>

<div class="ppt-cols-equal code-xs">
<div v-click="1">

```kotlin
import kotlin.math.sqrt

class Rectangle(var width: Double, var height: Double) {
    var color: String = "white"
    val isSquare: Boolean
        get() = width == height
    var area: Double
        get() = width * height
        set(value) {
            val ratio = sqrt(value / area)
            width *= ratio
            height *= ratio
        }
}
```

</div>
<div v-click="2">

```kotlin
val r = Rectangle(10.0, 20.0)
println(r.isSquare) // => false
println(r.area) // => 200.0
r.area = 300.0
println(r.width) // => 12.24744871391589
println(r.height) // => 24.49489742783178
r.color = "blue"
println(r.color) // => blue
```

</div>
</div>

---
title: "Héritage, classes abstraites et interfaces"
level: 2
---

# Héritage

<div class="ppt-cols">
<div>

- En Kotlin par défaut les classes sont **final**
  - On ne peut pas créer des classes filles
- Si on veut autoriser les sous-classes il faut ajouter le mot-clé **open**
- Les méthodes et propriétés redéfinies doivent être marquées **override**

</div>
<div class="code-sm flex flex-col gap-2">

```kotlin
open class A

class B : A()
```

```kotlin
open class A(val x: Int)

class B(val a: Int, val b: String) : A(a)
```

</div>
</div>

---
title: "Extension de classe"
level: 2
---

# Extensions

- Les extensions permettent d’ajouter des méthodes et des propriétés à une classe dont on n’est pas le propriétaire
  - Alternative simple à l’héritage qui n’est pas toujours possible

<div class="ppt-cols-equal code-sm mt-2">
<div v-click="1">

```kotlin
fun Int.estDivisiblePar(n : Int) = (this % n == 0)
print(111.estDivisiblePar(3)) // => true
```

</div>
<div v-click="2">

```kotlin
val Int.km : Double
    get() { return this * 1000.0 }
val Int.m : Double
    get() { return this.toDouble() }
val Int.mm : Double
    get() { return this * 0.001 }
val distance = 42.km + 110.m + 55.mm
print(distance) // => 42110.055
```

</div>
</div>

---
title: "Interface"
level: 3
---

# Interface

<div class="ppt-cols">
<div>

- **Format :** `interface NameOfInterface { interfaceBody }`
- Comme en Java
  - Définit le contrat que devront respecter toutes les classes qui implémentent l’interface
  - Contient la signature des méthodes et les noms des propriétés
  - Peut hériter d’autres interfaces

</div>
<div class="code-sm">

```kotlin
interface Clickable {
    val label: String
    fun click()
}

class Button(
    override val label: String
) : Clickable {
    override fun click() {
        println("Clic sur $label")
    }
}
```

</div>
</div>


---
title: "Classes abstraites"
level: 3
---

# Classes abstraites

<div class="ppt-cols">
<div>

- Doivent avoir le mot-clé **abstract**
- Alors on ne pourra pas créer d’instances de cette classe
- Le mot-clé **open** est inutile car on devra forcément subclasser cette classe
- Les méthodes et propriétés marquées **abstract** devront obligatoirement être redéfinies avec **override**

</div>
<div class="code-sm">

```kotlin
abstract class Animal(val name: String) {
    abstract fun sound(): String
    fun greet() = "$name dit ${sound()}"
}

class Dog(name: String) : Animal(name) {
    override fun sound() = "Ouaf"
}
```

</div>
</div>

---
title: "Enum"
level: 3
---

# Enum

<div class="ppt-cols-wide-code">
<div>

- Comme Java pour définir un type qui ne prend qu’un nombre fini de valeurs spécifiées qui sont constantes
- **Format :**
  - `enum class EnumName { NAME1, NAME2, … NAMEn }`

</div>
<div class="code-xs">

```kotlin
enum class Couleur(val r: Int, val g: Int, val b: Int) {
    ROUGE(255, 0, 0),
    VERT(0, 255, 0),
    BLEU(0, 0, 255);

    override fun toString()
        = String.format("%02X%02X%02X",
            r, g, b)
}
val col = Couleur.ROUGE
print(col) // => FF0000
```

</div>
</div>

---
title: "Classe de données, enum"
level: 2
---

# Data Class

<div class="ppt-cols-wide-code">
<div class="text-[0.98rem]">

- Une `Data Class` est une classe dont le seul but est de stocker des données
- Kotlin automatiquement
  - Génère getters et setters (pour `var`)
  - Implémente `toString()`, `equals()`, `hashCode()`, `copy()`
- **Format :**
  - `data class <NameOfClass>( parameterList )`

</div>
<div class="code-xs">

```kotlin
data class Person(val name: String, val age: Int)
// c'est tout !
// toString(), equals(), hashCode() et copy() sont générés automatiquement

val p1 = Person("Alice", 29)
println(p1) // => Person(name=Alice, age=29)
val p2 = p1.copy(name = "Bob")
println("$p2") // => Person(name=Bob, age=29)
println(p1 == p2) // => false
```

</div>
</div>

---
title: "Déstructuration"
level: 3
---

# Déstructuration

<div class="ppt-cols-wide-code">
<div>

- Les `data class`, `Pair`, `Triple` et entrées de `Map` peuvent être **déstructurées** en plusieurs variables via les fonctions `componentN()` générées automatiquement
- Utile dans les affectations et les boucles `for`

</div>
<div class="code-sm">

```kotlin
data class Person(val name: String, val age: Int)

val (nom, age) = Person("Alice", 29)
println("$nom a $age ans")

val scores = mapOf("Alice" to 18, "Bob" to 15)
for ((etudiant, note) in scores) {
    println("$etudiant : $note/20")
}
```

</div>
</div>

---
title: "Singleton, objet compagnon"
level: 2
---

# Singleton

<div class="ppt-cols">
<div>

- Kotlin offre la mise en place du design pattern Singleton sans rien à faire
  - Une unique instance peut exister de la classe
- On utilise la syntaxe **object** au lieu de **class**

</div>
<div class="code-sm">

```kotlin
object Calculator {
    val Pi : Double
        get() = Math.PI
    fun add(n1: Int, n2: Int): Int {
        return n1 + n2
    }
}
print(Calculator.Pi) // => 3.141592653589793
println(Calculator.add(2,4)) // => 6
```

</div>
</div>

---
title: "data object et value class"
level: 3
---

# `data object` et `value class`

<div class="ppt-cols-equal code-xs">
<div>

- **`data object`** (Kotlin 1.9+) : génère `toString()`, `equals()` et `hashCode()` propres pour un singleton (idéal dans un `sealed interface`)

```kotlin
data object EmptyState

println(EmptyState) // => EmptyState
```

</div>
<div>

- **`@JvmInline value class`** : enveloppe fortement typée autour d’une valeur unique, sans coût d’allocation à l’exécution

```kotlin
@JvmInline
value class UserId(val raw: String)

fun findUser(id: UserId) { /* ... */ }
```

</div>
</div>

---
title: "Classe scellée"
level: 2
---

# Classes et interfaces scellées (`sealed`)

<div class="ppt-cols-wide-code">
<div class="text-[0.95rem]">

- Une hiérarchie `sealed` (`sealed class` ou `sealed interface`) restreint les sous-types connus à la compilation (**même package et même module**)
- Combinée à `when`, elle garantit l’**exhaustivité** sans avoir besoin de branche `else`
- Très utilisée en Android/Compose pour modéliser un `UiState` ou des routes typées

</div>
<div class="code-xs">

```kotlin
sealed interface UiState {
    data object Loading : UiState
    data class Success(val items: List<String>) : UiState
    data class Error(val message: String) : UiState
}

fun render(state: UiState) = when (state) {
    UiState.Loading -> "Chargement..."
    is UiState.Success -> "${state.items.size} éléments"
    is UiState.Error -> "Erreur : ${state.message}"
}
```

</div>
</div>

---
title: "Objet compagnon"
level: 3
---

# Objet compagnon

<div class="ppt-cols-wide-code">
<div>

- Le ***companion object*** est ce qui remplace la notion de méthode ou de variable statique dans Kotlin
  - C’est un *object* marqué comme *companion* à l’intérieur d’une classe
  - Toutes les instances de la classe partagent l’objet compagnon

</div>
<div class="code-xs">

```kotlin
class PhysicsSystem {
    companion object WorldConstants {
        val gravity = 9.8
        val unit = "metric"
        fun computeForce(mass: Double, accel: Double): Double {
            return mass * accel
        }
    }
}
println(PhysicsSystem.gravity) // => 9.8
```

</div>
</div>

---
title: "Délégation (by)"
level: 3
---

# Délégation (`by`)

<div class="ppt-cols-wide-code">
<div>

- Le mot-clé **`by`** délègue l’implémentation d’une propriété ou d’une interface à un autre objet
- Très utilisé dans Jetpack Compose et Android (`by lazy`, `by remember`, `by viewModels()`)

</div>
<div class="code-xs">

```kotlin
// Initialisation paresseuse (calculée une seule fois au 1er accès)
val config: String by lazy {
    println("Chargement...")
    "Production"
}

// Délégation d'interface sans code répétitif
interface Logger { fun log(msg: String) }
class ConsoleLogger : Logger {
    override fun log(msg: String) = println(msg)
}
class Service(logger: Logger) : Logger by logger
```

</div>
</div>

---
title: "Opérateurs"
level: 3
---

# Opérateurs

- Kotlin permet de surcharger dans ses classes les opérateurs usuels du langage : `+`, `*`, `-`, `/` mais aussi `+=`, `*=`
- Syntaxe : on utilise dans la fonction le mot-clé `operator` avec le nom de l’opérateur à surcharger

<div class="max-w-150 mx-auto mt-3 code-sm">

```kotlin
data class Point(val x: Int, val y: Int) {
    operator fun plus(other: Point): Point {
        return Point(x + other.x, y + other.y)
    }
}
```

</div>

---
title: "Fonctions de portée"
level: 2
---

# Fonctions de portée

<div class="ppt-cols-equal">
<div>

- Il y a 5 “scoping functions” en Kotlin
- Elles fournissent une façon concise et expressive d’exécuter des blocs de code **dans le contexte d’un objet** grâce à une expression lambda

</div>
<div>
  <div class="text-center font-700 text-lg mb-3">
    <code>let</code> - <code>run</code> - <code>with</code> - <code>apply</code> - <code>also</code>
  </div>
  <div class="text-center font-600 text-xl mb-2">Avantages</div>

- Lisibilité
- Chaînage
- Immutabilité
- Style déclaratif

</div>
</div>

---
title: "scoping functions"
level: 3
---

# *scoping functions*

<div class="ppt-cols-equal">
<div>

- Les 5 fonctions de portée s’appliquent sur un objet.
- Pour faire référence à cet objet :
  - pour *let* et *also* l’objet devient l’attribut de l’expression lambda : on utilise **it**
  - pour *with*, *run* et *apply* on utilise **this** pour manipuler (et modifier) cet objet

</div>
<div>

- Résultat renvoyé :
  - *apply* et *also* renvoient l’objet manipulé
  - *with*, *run* et *let* renvoient la valeur de l’expression lambda

</div>
</div>

---
title: "let"
level: 3
---

# let

<div class="ppt-cols">
<div>

- *Prends cet objet, fais quelque chose avec, et renvoie un résultat*
- La valeur renvoyée est la dernière expression évaluée dans le lambda
  - **it** fait référence à l’objet sur lequel on travaille

<div class="console-out mt-3">

```text
The original string is: Kotlin
Length: 6
```

</div>
</div>
<div class="code-sm">

```kotlin [let example] {lines:false}
fun main() {
    //exemple let
    val name = "Kotlin"
    val length = name.let {
        println("The original string is: $it")
        it.length
    }
    println("Length: $length")
}
```

</div>
</div>

---
title: "run"
level: 3
---

# run

<div class="ppt-cols">
<div>

- Exécute un bloc de code en utilisant l’objet dans son contexte et retourne un résultat
- Souvent utilisé pour faire plusieurs actions sur un même objet
- L’objet de départ n’est pas modifié
- Utilise **this** au lieu de **it**

</div>
<div class="code-sm">

```kotlin {lines:false}
//exemple run
val greeting = "Hello".run {
    val exclamation = this + " World!"
    exclamation.uppercase()
}
println(greeting) // Outputs "HELLO WORLD!"
```

</div>
</div>

---
title: "with"
level: 3
---

# with

<div class="ppt-cols">
<div>

- Permet d’écrire un bloc dans lequel `this` représente l’objet sur lequel `with` est appliqué
- Évite de répéter le propriétaire des méthodes ou des objets
- Renvoie la dernière expression évaluée du lambda

<div v-click class="console-out mt-3">

```text
Car Details:
Brand: Tesla
Year: 2022
Mileage: 5000 km
```

</div>
</div>
<div class="code-xs">

```kotlin {lines:false}
data class Car(
    var brand: String,
    var year: Int,
    var mileage: Int
)

fun main() {
    val myCar = Car("Tesla", 2022, 5000)

    val carSummary = with(myCar) {
        println("Car Details:")
        println("Brand: $brand")
        println("Year: $year")
        println("Mileage: $mileage km")

        mileage += 500

        "Updated mileage for $brand is now $mileage km."
    }
}
```

</div>
</div>

---
title: "apply"
level: 3
---

# apply

<div class="ppt-cols">
<div>

- Utilisé pour configurer un objet et renvoyer la version modifiée
- Ressemble à `with` mais renvoie l’objet et pas la dernière expression
- L’utilisation de **this** est optionnelle

</div>
<div class="code-xs">

```kotlin {lines:false}
class A(
    var x : Int   = 0,
    var y : Int   = 0
)

fun main() {
    val objA = A().apply{
        x = 23
        y = 30
        y *= this.x
    }
    println(objA.y)
}
```

</div>
</div>

---
title: "also"
level: 3
---

# also

<div class="ppt-cols">
<div>

- Applique des opérations sur l’objet mais retourne l’objet original
- Utile pour déboguer ou logguer un objet
- **it** fait référence à l’objet sur lequel s’applique le `also`

<div class="console-out mt-3">

```text
Original list: [1, 2, 3]
taille est 3
[1, 2, 3, 4]
```

</div>
</div>
<div class="code-xs">

```kotlin {lines:false}
fun main() {
    val numbers = mutableListOf(1, 2, 3)
    numbers
        .also {
            println("Original list: $it")
            println("Size is ${it.size}")
        }
        .add(4)
    println(numbers) // Outputs: [1, 2, 3, 4]
}
```

</div>
</div>

---
title: "Tout ensemble !"
level: 3
---

# Tout ensemble !

<div class="ppt-cols items-center">
<div class="code-xs">

```kotlin {lines:false}
data class Person(
    var name: String,
    var age: Int,
    var city: String
)

fun main() {
    val people = listOf(
        Person("Alice", 25, "New York"),
        Person("Bob", 40, "Chicago"),
        Person("Charlie", 30, "San Francisco")
    )

    people
        .map { person ->
            person.apply {
                // Add 1 year to everyone's age
                age += 1
            }.also {
                // Print an initial log for each person
                println("Updated age for ${it.name} ${it.age}")
            }
        }
        .filter { it.age > 30 } // Filter out people aged <= 30
        .let { filteredPeople ->
            println("\nOnly ${filteredPeople.size} people older than 30:")
            filteredPeople
        }
        .forEach { person ->
            // Print final details for each filtered person
            println("Name: ${person.name}, Age: ${person.age}, City: ${person.city}")
        }
}
```

</div>
<div class="console-out">

```text
Updated age for Alice 26
Updated age for Bob 41
Updated age for Charlie 31

Only 2 people older than 30:
Name: Bob, Age: 41, City: Chicago
Name: Charlie, Age: 31, City: San Francisco
```

</div>
</div>

---
title: "Packages et modules"
level: 2
---

# Modules, Fichiers et Packages

- Pas de lien entre nom de fichier et nom de classe
  - Plusieurs classes reliées peuvent être dans le même fichier ainsi que des fonctions et des variables top-level
- Les packages sont les mêmes que dans Java
  - On définit un package avec la commande `package`
  - On importe le package avec `import`
- Qu’est-ce que c’est un module dans Kotlin ?
  - Un module au sens IntelliJ IDEA
  - Un module au sens Maven
  - Un source set de Gradle

---
title: "Programmation Générique"
level: 1
---

# Développement Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 1 : Le langage Kotlin</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '7.'">
    <h3>7. Programmation Générique</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Généricité"
level: 2
---

# Généricité

- Le principe de <span class="ppt-red">généricité</span> consiste à écrire des classes ou des fonctions assez générales pour pouvoir être appliquées à des types différents
- On factorise un algorithme
- Exemple de type générique :
  - `List<T>`
  - `T` peut être `Int`, ou `Double` ou `String` ou n’importe quoi d’autre
- Comme en Java, avec en plus la **variance au site de déclaration** (`in` / `out`) et les paramètres **`reified`**

---
title: "Utilisation d’un type générique"
level: 3
---

# Utilisation d’un type générique

- On ne peut pas utiliser un type générique dans le code :
  - on doit rendre concret le paramètre générique
- Le compilateur va créer un type concret pour chaque choix de type paramètre
  - respecte le typage statique
  - pas de conversion de type

---
title: "Vocabulaire"
level: 3
---

# Vocabulaire

- En création
  - Dans `class List<T> { …… }`
  - `List` est le *<span class="ppt-red">type générique</span>*
  - `T` est le *<span class="ppt-red">type paramètre</span>*
- En utilisation
  - Dans `val maListe : List<Int> = listOf(3, 1, 4, 1, 5)`
  - `List<Int>` est le *<span class="ppt-red">type construit</span>*
  - `Int` est le *<span class="ppt-red">type argument</span>*

---
title: "Classes génériques"
level: 2
---

# Classes génériques

- Dans une classe générique on fournit un ou plusieurs types paramètres qui peuvent être utilisés pour typer les attributs, les propriétés, les arguments des méthodes et leur type de retour
- **Contraintes** : on peut ajouter des contraintes sur le type paramètre
  - en spécifiant la ou les interfaces à respecter
  - en spécifiant une classe dont ils doivent hériter

Ainsi on pourra utiliser sur le type paramètre les méthodes et propriétés définies dans l’interface ou dans la classe mère.

---
title: "Exemple"
level: 3
---

# Exemple

<div class="max-w-195 mx-auto code-xs">

```kotlin
open class Animal(val name: String)

class Dog(name: String, val breed: String) : Animal(name)

class Cat(name: String, val color: String) : Animal(name)

class Refuge<T : Animal> {
    private val animals = mutableListOf<T>()

    fun addAnimal(animal: T) {
        animals.add(animal)
    }
}

val dogRefuge = Refuge<Dog>()
val catRefuge = Refuge<Cat>()
dogRefuge.addAnimal(Dog("Snoopy", "Golden Retriever"))
catRefuge.addAnimal(Cat("Garfield", "Orange"))
// dogRefuge.addAnimal(Cat("Felix", "Siamese")) // This line would cause a compile-time error
```

</div>

---
title: "Fonctions génériques"
level: 2
---

# Fonctions génériques

<div class="ppt-cols-wide-code">
<div>

- Dans une fonction générique, on déclare après `fun` les types paramètres qu’utilise cette fonction
- Lors de l’appel de la fonction générique les types construits remplacent les types paramètres

</div>
<div class="code-xs">

```kotlin
fun <E, T : List<E>> avantDernierOuNull (arg : T) : E? {
    if (arg.size < 2) {
        return null
    }
    return arg[arg.size - 2]
}
println(avantDernierOuNull(listOf(3, 1, 4, 1, 5, 9)))
println(avantDernierOuNull(listOf("un", "deux", "trois")))
println(avantDernierOuNull(listOf(3.1415)))
```

</div>
</div>

---
title: "Interfaces génériques"
level: 2
---

# Interfaces génériques

<div class="ppt-cols">
<div>

- De même on peut définir une interface générique qui peut dépendre de un ou plusieurs types paramètres
- On peut ensuite créer une classe générique ou pas qui implémente cette interface

</div>
<div class="code-xs">

```kotlin
interface Boite<T> {
    fun add(element: T)
    fun size(): Int
    fun isEmpty(): Boolean
}

class BoiteGen<T> : Boite<T> {
    private val elements = mutableListOf<T>()

    override fun add(element: T) =  elements.add(element)
    override fun size() = elements.size
    override fun isEmpty(): Boolean = elements.isEmpty()
}

class BoiteInt : Boite<Int> {
    private val liste = mutableSetOf<Int>()

    override fun add(element: Int) = liste.add(element)
    override fun size(): Int = liste.size
    override fun isEmpty(): Boolean = liste.isEmpty()
}
```

</div>
</div>

---
title: "Variance (out / in) et reified"
level: 3
---

# Variance (`out` / `in`) et `reified`

<div class="ppt-cols-equal code-xs">
<div>

- **`out T`** (covariance) : `T` est uniquement **produit** (renvoyé), ex. `List<out T>`
- **`in T`** (contravariance) : `T` est uniquement **consommé** (en paramètre), ex. `Comparable<in T>`

```kotlin
interface Producer<out T> {
    fun produce(): T
}
```

</div>
<div>

- **`inline` + `reified`** : conserve le type `T` à l’exécution malgré l’effacement de type de la JVM (utilisé par Ktor `body<T>()` et Koin `get<T>()`)

```kotlin
inline fun <reified T> isType(value: Any): Boolean =
    value is T
```

</div>
</div>

---
title: "Programmation Asynchrone"
level: 1
---

# Développement Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 1 : Le langage Kotlin</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '8.'">
    <h3>8. Programmation Asynchrone</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Principes"
level: 2
---

# Programmation asynchrone

- **Définition**
  - La programmation asynchrone est un paradigme dans lequel une opération longue (I/O, réseau, disque, temporisation, calcul distant) est démarrée sans bloquer le flot principal d’exécution, et dont le résultat est traité ultérieurement, via un mécanisme de notification ou de suspension/reprise.
- Bonne utilisation de threads de façon non bloquante et lisible
  - pas de gaspillage de CPU
  - améliorer la scalabilité
  - libérer les threads

---
title: "Différentes solutions"
level: 3
---

# Différentes solutions

- **Callback**
  - on fournit une fonction à appeler lorsque l’opération est terminée
- **Futures/Promises** (Java, Python, Javascript)
  - une valeur future (une promesse) représente un résultat à venir
- **Async/Await** (Java)
  - le thread n’est pas bloqué, mais l’exécution logique est suspendue
- **Coroutines** (Kotlin)
  - les coroutines sont empilables, annulables, légères, gérées dans un dispatcher

---
title: "Coroutines"
level: 2
---

# Propriétés des coroutines

- Propriétés
  - suspension explicite
  - pas liées à un thread
  - faible coût (CPU)
  - annulables

---
title: "Fonctions suspendables"
level: 3
---

# Fonctions suspendables

- Les fonctions suspendables peuvent uniquement être appelées dans une coroutine
- Exemple de fonction suspendable
  - `delay` : alternative à `sleep` pour faire une pause dans la coroutine
  - `await` : pour attendre la fin d’une coroutine lancée par `async`
  - `join` : pour attendre la fin d’une coroutine lancée par `launch`

---
title: "Builder de coroutines"
level: 3
---

# Builder de coroutines

<div class="text-[0.98rem]">

- `runBlocking` :
  - bloque le programme tant que toutes les opérations définies dans la coroutine ne sont pas terminées
  - Pas vraiment asynchrone mais permet d’appeler des fonctions suspendables
- `launch` :
  - tâche sans retour
  - s’appelle à partir d’un scope de coroutine (par exemple `viewModelScope`)
  - ne bloque pas le programme
- `async` :
  - tâche avec résultat
  - s’appelle à partir d’un scope
  - la méthode `await` permet d’attendre le résultat de la coroutine

</div>

---
title: "Exemple"
level: 3
---

# Exemple

<div class="ppt-cols-3 code-xs mt-1">
<div>

```kotlin
runBlocking {
    println("Avant le lancement")
    launch {
        delay(1000)
        println("Job terminé")
    }
    println("Après le lancement")
}
//Affichage :
//Avant le lancement
//Après le lancement
//Job terminé
```

</div>
<div>

```kotlin
runBlocking {
    val job = launch {
        delay(1000)
        println("Job terminé")
    }

    println("Avant join")
    job.join()
    println("Après join")
}
//Affichage :
//Avant join
//Job terminé
//Après join
```

</div>
<div>

```kotlin
runBlocking {
    val result = async {
        delay(1000)
        42
    }

    println("Avant join")
    println(result.await())
    println("Après join")
}
//Affichage :
//Avant join
//42
//Après join
```

</div>
</div>

---
title: "Coroutine scope"
level: 3
---

# Coroutine scope

- Un **CoroutineScope** définit le contexte de vie dans lequel des coroutines sont lancées, incluant :
  - leur durée de vie
  - leur hiérarchie
  - leur politique d’annulation
  - leur dispatcher par défaut
- La méthode `coroutineScope` crée un scope local
- `withContext` change le contexte temporairement de la coroutine

---
title: "Dispatcher"
level: 3
---

# Dispatcher

- Un **CoroutineDispatcher** est le composant responsable de décider sur quel thread (ou pool de threads) une coroutine est exécutée à un instant donné, et quand elle est reprise après une suspension.
- Une coroutine n’exécute jamais de code toute seule
  - elle *demande* à un dispatcher *où* et *quand* continuer.
- Une coroutine peut changer de thread au fil de son exécution sans que le code ne le sache.
- Le Dispatcher représente la politique d’exécution de la coroutine

---
title: "Types de dispatcher"
level: 3
---

# Types de dispatcher

- `Dispatchers.Default`
  - calculs lourds, utilisation de la RAM
  - interdit de bloquer !!
- `Dispatchers.IO`
  - I/O bloquantes
  - lecture de fichiers, appels REST, lecture BD
- `Dispatchers.Main`
  - UI (pour Android, Compose)
  - Mise à jour graphique uniquement

---
title: "Exemple"
level: 3
---

# Exemple

<div class="ppt-cols-equal code-xs">
<div>

```kotlin
suspend fun loadUserData(): String = coroutineScope {

    val userDeferred = async(Dispatchers.IO) {
        println("fetchUser sur ${Thread.currentThread().name}")
        delay(500) // simulation I/O
        "Alice"
    }

    val ordersDeferred = async(Dispatchers.IO) {
        println("fetchOrders sur ${Thread.currentThread().name}")
        delay(700)
        listOf(1, 2, 3)
    }

    val user = userDeferred.await()
    val orders = ordersDeferred.await()

    val summary = withContext(Dispatchers.Default) {
        println("computeSummary sur ${Thread.currentThread().name}")
        "User $user has ${orders.size} orders"
    }

    summary
}
```

</div>
<div>

```kotlin
runBlocking {
    println("main sur ${Thread.currentThread().name}")

    val result = loadUserData()

    println("Résultat final : $result")
}
//Affichage possible :
//main sur main
//fetchUser sur     DefaultDispatcher-worker-1
//fetchOrders sur DefaultDispatcher-worker-2
//computeSummary sur DefaultDispatcher-worker-3
//Résultat final : User Alice has 3 orders
```

</div>
</div>

---
title: "Job et Deferred"
level: 3
---

# Job et Deferred

- `Job` est le type renvoyé par `launch`
- `Deferred<T>` est le type renvoyé par `async`, hérite de `Job`
- Méthodes de `Job` :
  - `isActive`
  - `isCompleted`
  - `isCancelled`
  - `cancel`
  - `await`
  - `join`

---
title: "Etats de Job"
level: 3
---

# Etats de Job

<div class="flex justify-center mt-4">
  <img src="./assets/job-states.png" alt="États d'un Job Coroutine" class="max-h-76 w-auto ppt-diagram-light" />
</div>

---
title: "Exemple"
level: 3
---

# Exemple

<div class="max-w-165 mx-auto code-xs mt-1">

```kotlin
runBlocking {
    val jobs = List(5) { index ->
        launch {
            delay((1..10).random() * 100L)
            println("Coroutine $index finished")
        }
    }
    jobs.forEach { it.join() }
    println("All coroutines completed")
}
//Affichage possible :
//Coroutine 2 finished
//Coroutine 0 finished
//Coroutine 4 finished
//Coroutine 1 finished
//Coroutine 3 finished
//All coroutines completed
```

</div>

---
title: "Sequence"
level: 3
---

# Sequence

- Les séquences Kotlin sont construites avec des coroutines

<div class="max-w-180 mx-auto mt-2 code-xs">

```kotlin {lines:false}
val fibonacci = sequence { // A coroutine builder!
    var cur = 1
    var next = 1
    while (true) {
        yield(cur) // A suspending call!
        cur += next
        next = cur - next
    }
}

val iter = fibonacci.iterator() // nothing happens yet
println(iter.next()) // process up to the first yield → 1
println(iter.next()) // wake up and continue → 1
println(iter.next()) // 2 and then to infinity and beyond
```

</div>

---
title: "Channels"
level: 2
---

# Channels

- Les **channels** permettent la communication entre deux coroutines
  - sans mémoire partagée
  - sans verrous
  - sans race condition
- C’est une file de messages asynchrone, typée, safe pour la concurrence et suspendable
- On définit un `Channel<T>`
  - `send` : ajoute un élément sur le channel
  - `receive` : lit un élément sur le channel (et l’enlève)
  - `close` et `cancel`

---
title: "Exemple minimal de Channel"
level: 3
---

# Exemple minimal de Channel

<div class="ppt-cols">
<div class="code-sm">

```kotlin
val channel = Channel<Int>()

launch {
    channel.send(42)
}

launch {
    println(channel.receive())
}
```

</div>
<div>

- La méthode `receive` suspend la coroutine
  - elle attend qu’il y ait quelque chose à lire sur le channel

</div>
</div>

---
title: "Types de Channel"
level: 3
---

# Types de Channel

<div class="text-[0.95rem]">

- **RENDEZVOUS**
  - channel non bufferisé : le `send` suspend la coroutine qui émet jusqu’au `receive` de la coroutine qui reçoit
  - `Channel<Int>()`
- **BUFFERED**
  - on associe un buffer au channel dont on spécifie la taille
  - `send` ne suspend pas la coroutine qui émet
  - `Channel<Int>(capacity = 10)`
- **CONFLATED**
  - seul le dernier émis est gardé dans le channel
  - `Channel<Int>(Channel.CONFLATED)`
- **UNLIMITED**
  - sans limite de taille

</div>

---
title: "Producteur/Consommateur"
level: 3
---

# Producteur/Consommateur

<div class="ppt-cols">
<div class="code-xs">

```kotlin
runBlocking {
    val channel = Channel<Int>()

    launch {
        repeat(5) {
            println("A : $it envoyé" )
            channel.send(it)
            println("A : $it a été lu " )

        }
        channel.close()
    }

    launch {
        for (x in channel) {
            println("B : $x reçu")
        }
    }
}
```

</div>
<div class="console-out">

```text
A : 0 envoyé
B : 0 reçu
A : 0 a été lu
A : 1 envoyé
A : 1 a été lu
A : 2 envoyé
B : 1 reçu
B : 2 reçu
A : 2 a été lu
A : 3 envoyé
A : 3 a été lu
A : 4 envoyé
B : 3 reçu
B : 4 reçu
A : 4 a été lu
```

</div>
</div>

---
title: "Flows"
level: 2
---

# Flow

- Façon moderne de gérer des flux de données asynchrones
- Pour représenter
  - des valeurs séquentielles
  - produites dans le temps de manière asynchrone
  - sans erreurs de concurrence ni perte de valeurs
- Typiquement
  - des données issues d’une API ou d’une BD à destination de l’UI
  - des résultats de capteurs
  - un flux de données dans un traitement de type BO

---
title: "Flow froid/chaud"
level: 3
---

# Flow froid/chaud

- On distingue les flows froids (*cold*) des flows chauds (*hot*)
- **flow froid** :
  - recommence sa production pour chaque observateur
  - exemple : Netflix
  - Kotlin : **flow** est un flow froid
- **flow chaud** :
  - produit des valeurs indépendamment des observateurs
  - exemple : Live TV
  - Kotlin : **stateflow** est un flow chaud

---
title: "définition d’un flow"
level: 3
---

# définition d’un flow

- `interface Flow<T>`
  - flux de valeurs asynchrones
  - paresseux
  - séquentiel
  - structuré
  - froid
- propose une méthode suspendable *collect*
  - chaque *collect* relance la production
- la fonction *emit* ajoute une valeur dans le flow
- fonction *flow* `{}` crée un flow dans une coroutine

---
title: "Exemple"
level: 3
---

# Exemple

<div class="ppt-cols items-center">
<div class="code-sm">

```kotlin
val numbers = flow {
    for (i in 1..3) {
        delay(100)
        emit(i)
    }
}

runBlocking {
    numbers.collect { value ->
        println("Reçu $value")
    }
    numbers.collect { println("$it reçu à nouveau") }
}
```

</div>
<div class="console-out">

```text
Reçu 1
Reçu 2
Reçu 3
1 reçu à nouveau
2 reçu à nouveau
3 reçu à nouveau
```

</div>
</div>

---
title: "Stateflow"
level: 3
---

# Stateflow

- `StateFlow` permet de représenter un état courant
  - qui évolue dans le temps
  - observable de manière asynchrone
  - toujours disponible
- Exemple classique :
  - fournir l’état d’un composant de l’UI
  - gérer l’état de la session utilisateur (connecté, non connecté)
- Il existe une version Mutable

---
title: "Principes d’un StateFlow"
level: 3
---

# Principes d’un StateFlow

- Possède toujours une valeur courante et émet cette valeur à tout nouvel observateur (propriété *value*)
- Création (valeur initiale obligatoire)
  - `val state = MutableStateFlow(0)`
- Mise à jour
  - `state.value = 42`
  - `state.update { it + 1 }`
- Observation (dans n’importe quelle coroutine)
  - `state.collect { value -> .. on indique ce qu’il faut faire … }`

---
title: "SharedFlow et erreurs en coroutines"
level: 3
---

# `SharedFlow` et erreurs en coroutines

<div class="ppt-cols-equal">
<div>

- **`SharedFlow`** vs **`StateFlow`** :
  - `StateFlow` garde toujours la **dernière valeur** (état de l’UI)
  - `SharedFlow` diffuse des **événements ponctuels** (navigation, *snackbar*) sans valeur initiale
- **Annulation & exceptions** :
  - Dans un `try/catch` en coroutine, ne jamais avaler `CancellationException` (la relancer pour préserver l’annulation structurée)

</div>
<div class="code-xs">

```kotlin
val events = MutableSharedFlow<String>()

suspend fun sendEvent(msg: String) {
    events.emit(msg)
}

suspend fun safeCall() = try {
    // appel réseau...
} catch (e: CancellationException) {
    throw e // toujours propager l'annulation !
} catch (e: Exception) {
    println("Erreur : ${e.message}")
}
```

</div>
</div>
