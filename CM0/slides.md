---
favicon: ./assets/favicon.svg
theme: slidev-theme-mobileai
title: Développement Mobile et IA — Présentation du Cours
titleTemplate: '%s — MIAGE Nice'
author: Leo Donati
info: |
  ## Développement Mobile et IA — Présentation du Cours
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
    Développement Mobile et IA<br />
    Présentation du Cours
  </h1>
  <div class="cover-meta">
    <div class="miage">MIAGE</div>
    <div class="year">2026-2027</div>
    <div class="author">Leo Donati</div>
  </div>
  <img src="./assets/cover-android-kotlin.png" alt="Android et Kotlin" class="cover-cube" />
</div>


---
title: "Objectifs"
level: 1
---

# Objectifs

- Découvrir le langage **Kotlin** et son écosystème
- Connaître les principes du **Modern Android Development**
- Appliquer les bonnes pratiques d’architecture Android
- Étendre ces concepts à d’autres plateformes avec **KMP**
- Utiliser Kotlin pour intégrer l’**IA** dans une application


---
title: "Plan"
level: 3
---

# Plan

Quatre parties :

1. **Le langage Kotlin**
2. **Modern Android Development** avec Jetpack Compose
3. **Kotlin Multiplatform (KMP)** et Compose Multiplatform
4. **Écosystème Kotlin pour l’Intelligence Artificielle**


---
title: "Évaluation"
level: 3
---

# Évaluation

- **QCM final** sur papier sans documents : **60 %**
- **TD1** en Kotlin : **10 %**
- **TD2** en Android : **15 %**
- **TD3** avec IA : **15 %**


---
title: "Support de cours"
level: 3
---

# Support de cours

- Tout se trouve sur [GitHub](https://github.com/UniCA-EMSI-CASA-IA2/Mobile-AI)
- Il faut accepter l’invitation de GitHub pour avoir accès au cours
- Les TD sont des *assignments* présents sur **GitHub Classroom** :
  - il faut accepter chaque assignment
  - cloner le repository en local
  - travailler dans le repo cloné
  - faire des commits et des push pour mettre à jour le repo classroom
  - en respectant les délais


---
title: "Pré-requis"
level: 3
---

# Pré-requis

- **Java**
- IDE perfectionné : **IntelliJ IDEA**, **Android Studio**
- **Git** et **GitHub**
- Outils d’automatisation de build : **Maven / Gradle**


---
title: "Histoire d’Android"
level: 1
---

# Histoire d’Android

<div class="ppt-cols items-center">
<div class="text-[0.92rem]">

- Lancé par Google en **2007**
- Composé de **5 couches** :
  - un OS mobile basé sur le noyau **Linux**
  - des bibliothèques logicielles (WebKit, OpenGL ES, SQLite)
  - un environnement d’exécution pour la plate-forme Java (**ART** : *Android RunTime* remplace en 2014 la VM Dalvik)
  - un framework et un SDK
  - un ensemble d’applications standards (navigateur, téléphone, messagerie)
- [Android 16](https://developer.android.com/about/versions/16) est la dernière version stable (2025)
- Android 17 prévue en 2026 (actuellement bêta 4)

</div>
<div class="flex justify-center">
  <img src="./assets/android-16.png" alt="Android 16" class="ppt-img-card !max-h-60" />
</div>
</div>


---
title: "Android et Kotlin"
level: 3
---

# Android et Kotlin

<div class="ppt-cols items-center">
<div>

- Jusqu’en **2017**, Java est le seul langage officiel pour Android
- À **Google I/O 2017**, Kotlin devient le second langage officiel
- À **Google I/O 2019**, Kotlin devient officiellement le langage recommandé par Google pour Android
- À **Google I/O 2026**, **Jetpack Compose** est le framework officiel pour définir l’Interface Utilisateur (UI) des applications Android :
  - plus de views en XML
  - plus de fragments

</div>
<div class="flex justify-center">
  <img src="./assets/android-kotlin.png" alt="Android et Kotlin" class="ppt-img-card !max-h-56 ppt-diagram-light" />
</div>
</div>


---
title: "Android Moderne"
level: 3
---

# Android Moderne

<div class="ppt-cols items-center">
<div class="text-[0.92rem]">

- Principes du **Modern Android Development** :
  - Kotlin au lieu de Java
  - UI définie de façon déclarative avec **Jetpack Compose** via des fonctions **composables** au lieu de vues en XML
  - Une seule activité (pas de fragments)
  - Navigation entre composants avec **Nav3**
  - Architecture unifiée :
    - séparation entre couches
    - *Unidirectional Data Flow* (UDF)
    - utilisation d’objets immuables
  - Programmation asynchrone avec flux et DataFlow

</div>
<div class="flex justify-center">
  <img src="./assets/mad-architecture.png" alt="Modern Android Architecture" class="ppt-img-card !max-h-68 ppt-diagram-light" />
</div>
</div>


---
title: "Histoire de Kotlin"
level: 1
---

# Histoire de [Kotlin](https://kotlinlang.org/)

<div class="ppt-cols items-center">
<div>

- Créé par **JetBrains** en **2011**
- Version **1.0** en **2016**
- Annoncé en **2017** comme langage de programmation officiel d’Android par Google
- Version **1.5** en **2021**
- Version actuelle : **2.4.0** en mai 2026 pour les 15 ans du langage
- Site officiel : [https://kotlinlang.org/](https://kotlinlang.org/)

</div>
<div class="flex justify-center">
  <img src="./assets/kotlin-logo.png" alt="Logo Kotlin" class="ppt-img-card !max-h-52 ppt-diagram-light" />
</div>
</div>


---
title: "JetBrains"
level: 3
---

# JetBrains

<div class="ppt-cols items-center">
<div>

- Entreprise fondée en **2000** à Prague par 3 développeurs russes :
  - Sergey Dmitriev
  - Valentin Kipyatkov
  - Eugene Belyaev
- Leur spécialité est le développement d’IDE dont le plus connu est **IntelliJ IDEA** pour Java (2001), écrit en Java et en Kotlin.

<div class="mt-4 flex justify-start">
  <img src="./assets/jetbrains-logo.png" alt="JetBrains" class="h-14 w-auto ppt-diagram-light rounded p-1" />
</div>

</div>
<div class="grid grid-cols-3 gap-3 items-center justify-items-center">
  <img src="./assets/jetbrains-founder-1.png" alt="Fondateur JetBrains 1" class="ppt-img-card !max-h-40" />
  <img src="./assets/jetbrains-founder-2.png" alt="Fondateur JetBrains 2" class="ppt-img-card !max-h-40" />
  <img src="./assets/jetbrains-founder-3.png" alt="Fondateur JetBrains 3" class="ppt-img-card !max-h-40" />
</div>
</div>


---
title: "Île de Kotline"
level: 3
---

# Île de Kotline

<div class="ppt-cols-equal items-center mt-2">
<div class="flex justify-center">
  <img src="./assets/kotlin-island-map.png" alt="Carte de l'île de Kotline" class="ppt-img-card !max-h-80" />
</div>
<div class="flex justify-center">
  <img src="./assets/kotlin-island-photo.png" alt="Photo de l'île de Kotline" class="ppt-img-card !max-h-80" />
</div>
</div>

---
title: "Objectifs du langage"
level: 3
---

# Objectifs du langage

- Améliorer la productivité des développeurs
- Combler les lacunes de Java
- Offrir une syntaxe plus concise et expressive
- Prise en charge des fonctionnalités modernes de programmation
- Interopérabilité avec le code Java existant
- Faciliter le développement d’applications Android
- Ajouter plus de sécurité et de testabilité


---
title: "Caractéristiques du langage"
level: 3
---

# Caractéristiques du langage

- Orienté objet
- Fonctionnel
- Statiquement typé
- Inférence de type
- Types nullables
- Interopérable avec Java
- Asynchronicité
- Important écosystème


---
title: "Kotlin vs. Java dans Android"
level: 3
---

# Kotlin vs. Java dans Android

<div class="ppt-cols items-center">
<div class="text-[0.94rem]">

- Il ne faut pas raisonner en binaire car une app professionnelle mixe les deux langages.
- Typiquement :
  - **Kotlin** pour l’UI, la logique métier, les nouvelles features
  - **Java** pour la partie *legacy*, anciens SDK, libs historiques
- Dans la pratique industrielle il y a une coexistence :
  - Kotlin est le standard *de facto* pour les nouveaux projets
  - Java reste en héritage
- Marché de l’emploi 2025 :
  - **70 %** des offres Android demandent Kotlin ([Hyperskill](https://hyperskill.org/blog/post/kotlin-vs-java))

</div>
<div class="flex justify-center">
  <img src="./assets/kotlin-vs-java.png" alt="Kotlin vs Java" class="ppt-img-card !max-h-60" />
</div>
</div>


---
title: "Écosystème Kotlin"
level: 3
---

# Écosystème Kotlin

Aujourd’hui Kotlin n’est plus seulement dans le monde Android :

- **Kotlin Multiplatform** et **Compose Multiplatform** permettent de cibler :
  - **iOS**
  - **Web** avec WebAssembly
  - **JVM** sur Desktop
- Des API Java sont en fait codées partiellement en Kotlin
- Kotlin pour développer des serveurs et API avec **Ktor**
- Les frameworks **Spring** et **Spring Boot** offrent le support Kotlin
- Kotlin pour le Machine Learning avec **Kotlin Notebooks**
- Kotlin pour développer des agents IA avec **Koog**


---
title: "JetBrains et IA"
level: 3
---

# JetBrains et IA

<div class="ppt-cols items-center">
<div class="text-[0.93rem]">

- [Junie](https://www.jetbrains.com/fr-fr/junie/) est l’agent IA intégré dans les IDE de JetBrains et Android Studio
  - 10 LLM disponibles en BYOK
- **Junie CLI** :
  - dans le [terminal](https://junie.jetbrains.com/docs/junie-cli.html)
  - dans [GitHub Actions](https://junie.jetbrains.com/docs/junie-on-github.html)
- Environnement de Développement Agentique [Air](https://www.jetbrains.com/help/air/quick-start-with-air.html) :
  - soit via JetBrains AI qui fonctionne comme orchestrateur
  - soit via votre provider (Anthropic, OpenAI, Google)
- [AI Agent Skills for Kotlin](https://github.com/Kotlin/kotlin-agent-skills) sur GitHub

</div>
<div class="flex flex-col items-center gap-4">
  <img src="./assets/junie-logo.png" alt="JetBrains Junie" class="ppt-img-card !max-h-24 ppt-diagram-light" />
  <img src="./assets/air-logo.jpeg" alt="JetBrains Air" class="ppt-img-card !max-h-32" />
</div>
</div>

---
title: "JetBrains Education"
level: 3
---

# JetBrains Education

<div class="ppt-cols items-center">
<div>

- En tant qu’étudiants : [accès gratuit](https://www.jetbrains.com/shop/eform/v2/students) à tous les IDE JetBrains
- [JetBrains Academy](https://academy.jetbrains.com/) offre des cours interactifs qui s’ouvrent directement dans l’IDE

</div>
<div class="flex justify-center">
  <img src="./assets/jetbrains-academy.png" alt="JetBrains Academy" class="ppt-img-card !max-h-68" />
</div>
</div>
