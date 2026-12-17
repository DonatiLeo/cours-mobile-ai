---
favicon: ./assets/favicon.svg
theme: slidev-theme-mobileai
title: Programmation Mobile et IA — Kotlin Multiplatform
titleTemplate: "%s — MIAGE Nice"
author: Leo Donati
info: |
  ## Programmation Mobile et IA — Kotlin Multiplatform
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
    Kotlin Multiplatform
  </h1>
  <div class="cover-meta">
    <div class="miage">MIAGE</div>
    <div class="year">2026-2027</div>
    <div class="author">Leo Donati</div>
  </div>
</div>


---
title: "Kotlin Multiplatform"
level: 1
---

# Programmation Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 4 : Kotlin Multiplatform</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '1.'">
    <h3>1. Kotlin Multiplatform</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>


---
title: "Kotlin Multiplatform"
level: 2
---

# Kotlin Multiplatform

<div class="flex justify-center items-center mt-2">
  <img src="./assets/kmp-hero.png" alt="Kotlin Multiplatform — Android, iOS, Web, Desktop, Server" class="ppt-img-card !max-h-[410px]" />
</div>


---
title: "Kotlin Multiplatform"
level: 3
---

# [Kotlin Multiplatform](https://kotlinlang.org/multiplatform/)

- **Kotlin Multiplatform (KMP)** est une technologie qui permet de créer des applications sur différentes plateformes et de réutiliser de façon efficace le même code tout en conservant les avantages du développement natif.
- En **2024**, Google annonce le support de KMP pour Android de façon à partager la *Business Logic* des applications sur différentes plateformes.

---
title: "Plateformes cibles"
level: 2
---

# Plateformes cibles

<div class="text-[0.95rem] leading-snug">

- **Kotlin/JVM** : `jvm()`
  - là où il y a une machine virtuelle Java : Linux, Windows, macOS
- **Kotlin/Android** : `androidTarget()`
  - semblable à JVM mais on cible **DALVIK/ART**
- **Kotlin/Native** :
  - le code Kotlin est compilé directement en binaire machine natif en passant par une représentation intermédiaire **LLVM**
  - pas de Machine Virtuelle requise
  - totalement interopérable avec **C/C++**, **Objective-C/Swift**
- **Kotlin/JS** :
  - le code est compilé en JavaScript standard
- **Kotlin/WASM** :
  - compilation en bytecode binaire **WebAssembly** et exécuté par le navigateur

</div>


---
title: "Fonctionnement"
level: 3
---

# Fonctionnement

- **Transformation d’une app Android en app cross-platform**
  - une grande partie du code est réutilisable : **Room**, **ViewModel**, **DataStore**
- **Sur iOS** :
  - le code natif Swift peut appeler du Kotlin
  - ou bien on définit l’UI avec **Compose**
  - ou mélangé avec **SwiftUI**
- **On Desktop** :
  - on utilise **Compose Multiplatform** pour définir des UI modernes communes pour macOS, Windows ou Linux via la JVM
- [https://www.jetbrains.com/kotlin-multiplatform/](https://www.jetbrains.com/kotlin-multiplatform/)


---
title: "Target"
level: 2
---

# Target

- La liste des plateformes ciblées constitue la liste de **targets**
- Chaque target a un **source set** correspondant :
  - ensemble de fichiers sources avec ses propres dépendances et options de compilation
- En plus du code spécifique à chaque target, il y a le code partagé dans `commonMain`
  - ne peut rien utiliser de spécifique à une plateforme, mais peut utiliser la librairie multiplateforme


---
title: "Système de fichiers"
level: 3
---

# Système de fichiers

<div class="flex justify-center items-center mt-4">
  <img src="./assets/kmp-filesystem.png" alt="Arborescence des source sets KMP" class="ppt-img-card !max-h-[380px]" />
</div>


---
title: "Hiérarchie d’un projet KMP"
level: 2
---

# Hiérarchie d’un projet KMP

<div class="ppt-cols items-center mt-2">
<div class="code-sm">

```kotlin
kotlin {
    androidTarget()
    iosArm64()
    iosSimulatorArm64()
}
```

</div>
<div class="flex justify-center">
  <img src="./assets/kmp-hierarchy.png" alt="Hiérarchie des targets KMP" class="ppt-img-card !max-h-[370px]" />
</div>
</div>


---
title: "Dépendances"
level: 3
---

# Dépendances

On utilise **Gradle** pour définir les dépendances spécifiques à un target :

<div class="code-sm mt-2">

`commonMain` (`build.gradle.kts`) :

```kotlin
kotlin {
    sourceSets {
        commonMain.dependencies {
            implementation("com.example:my-library:1.0") // library shared for all targets
        }
    }
}
```

`androidMain` (`build.gradle.kts`) :

```kotlin
sourceSets {
    androidMain.dependencies {
        implementation("com.example.android:app-magic:12.3")
    }
}
```

</div>


---
title: "Assemblage des modules"
level: 3
---

# Assemblage des modules

<p class="text-center text-[1.05rem] mb-4">Gradle se charge d’assembler les modules</p>

<div class="flex justify-center items-center mt-4">
  <img src="./assets/kmp-gradle-modules.png" alt="Gradle assemble commonMain avec androidMain et iosMain" class="ppt-img-card !max-h-[320px] ppt-diagram-light" />
</div>


---
title: "expect / actual"
level: 2
---

# expect / actual

- Kotlin utilise le mécanisme des déclarations **expect / actual** pour définir des API spécifiques à certaines plateformes :
  - le code commun est défini avec le mot-clé `expect` : pas d’implémentation, seulement des signatures de fonctions ou de classes
  - dans le source set spécifique à une target, on déclare le même code (fonction ou classe) avec le mot-clé `actual`
- C’est lors de la compilation pour une cible donnée que le compilateur fait le lien entre les déclarations `expect` et celles `actual` pour intégrer le code spécifique.


---
title: "Exemple expect / actual"
level: 3
---

# Exemple `expect` / `actual`

<div class="grid grid-cols-2 gap-4 items-start mt-1">
<div class="code-xs">

Dans `commonMain`, on déclare la classe et la fonction `expect` :

```kotlin
package identity

class Identity(val userName: String, val processID: Long)

expect fun buildIdentity(): Identity
```

Dans `jvmMain`, avec les API Java standard :

```kotlin
package identity

import java.lang.System
import java.lang.ProcessHandle

actual fun buildIdentity() = Identity(
    System.getProperty("user.name") ?: "None",
    ProcessHandle.current().pid()
)
```

</div>
<div class="code-xs">

Dans `nativeMain`, avec les dépendances natives [POSIX](https://kotlinlang.org/docs/multiplatform/multiplatform-connect-to-apis.html) :

```kotlin
package identity

import kotlinx.cinterop.toKString
import platform.posix.getlogin
import platform.posix.getpid

actual fun buildIdentity() = Identity(
    getlogin()?.toKString() ?: "None",
    getpid().toLong()
)
```

</div>
</div>


---
title: "Écosystème KMP"
level: 2
---

# Écosystème de bibliothèques KMP (`commonMain`)

La plupart des bibliothèques modernes vues en **chapitre 2** fonctionnent directement dans `commonMain` :

<div class="text-[0.82rem] leading-snug mt-2">

| Besoin | Bibliothèque KMP | Rôle |
| :--- | :--- | :--- |
| **Asynchrone & Flux** | `kotlinx.coroutines` | Coroutines, `Flow`, `StateFlow` multiplateformes |
| **Réseau & JSON** | **Ktor Client** + `kotlinx.serialization` | Requêtes HTTP et (dé)sérialisation typée |
| **Base locale & Préfs** | **Room KMP** / **DataStore** | Persistance SQLite et clé-valeur partagées |
| **Injection de dép.** | **Koin** | Modules DI et `koinViewModel()` multiplateformes |
| **Images** | **COIL 3** (`AsyncImage`) | Chargement asynchrone et cache Android / iOS / Desktop / Web |
| **Logs & Dates** | **Kermit** / `kotlinx.datetime` | Logging multiplateforme et manipulation de dates |
| **Tests** | `kotlin.test` / **Kotest** | Tests unitaires partagés dans `commonTest` |

</div>

---
title: "Interopérabilité iOS / Swift"
level: 2
---

# Interopérabilité iOS / Swift

<div class="ppt-cols items-start mt-2">
<div class="text-[0.93rem]">

- Le module partagé Kotlin est compilé via **Kotlin/Native** en **`.xcframework`** consommé par Xcode / Swift
- **Interop historique via Objective-C** :
  - Certaines constructions Kotlin (`suspend`, `Flow`, `sealed`, valeurs par défaut) perdent en ergonomie côté Swift
- **Solutions modernes** :
  - **Swift Export** (JetBrains) : export direct vers Swift idiomatique
  - **SKIE** (Touchlab) : transforme `Flow` → `AsyncSequence` et `sealed` → `enum` Swift
- **Contrainte pratique** : **macOS + Xcode** restent indispensables pour compiler et tester la cible iOS

</div>
<div class="code-xs">

```kotlin
// Kotlin (commonMain)
class GreetingRepository {
    suspend fun fetchGreeting(): String = "Bonjour KMP"
}
```

```swift
// Swift (iosApp)
let repo = GreetingRepository()
Task {
    let text = try await repo.fetchGreeting()
    print(text)
}
```

</div>
</div>


---
title: "Tests partagés (commonTest)"
level: 3
---

# Tests partagés (`commonTest`)

<div class="ppt-cols-wide-code items-start mt-2">
<div>

- Comme pour `commonMain`, un source set **`commonTest`** regroupe les tests indépendants de la plateforme
- Un même test écrit une seule fois est exécuté sur **toutes les targets** configurées (JVM, Android, iOS Simulator, JS/Wasm)
- Utilise **`kotlin.test`** (inclus), **`kotlinx-coroutines-test`** (`runTest`) ou **Kotest**

</div>
<div class="code-sm">

```kotlin
// commonTest/kotlin/GreetingTest.kt
import kotlin.test.Test
import kotlin.test.assertTrue
import kotlinx.coroutines.test.runTest

class GreetingTest {
    @Test
    fun greetingContainsKmp() = runTest {
        val repo = GreetingRepository()
        assertTrue("KMP" in repo.fetchGreeting())
    }
}
```

</div>
</div>


---
title: "Cross-platform frameworks"
level: 2
---

# Cross-platform frameworks

<div class="text-[0.68rem] leading-tight mt-1">

| Framework | Language | Code sharing across platforms | Community maturity | App examples |
| :--- | :--- | :--- | :--- | :--- |
| **Kotlin Multiplatform** | Kotlin | Flexible code sharing of business logic and UI across platforms, while keeping native platform code where needed. | Growing rapidly | Duolingo, McDonald's, Forbes, Philips, H&M, Bolt |
| **Flutter** | Dart | Most application logic and UI shared within a single Dart codebase. | Large and mature | eBay Motors, Alibaba, Google Pay, ByteDance apps |
| **React Native** | JavaScript, TypeScript | Business logic and UI components shared across platforms, from individual features to complete applications. | Large and mature | Microsoft Office, Teams, Xbox Game Pass; Facebook, Instagram |
| **.NET MAUI** | C#, XAML | Business logic and UI shared across platforms within a single C# codebase. | Established | NBC Sports Next, Escola Agil, Azure App |
| **Ionic** | JavaScript | Most application logic and UI shared through a single web-based codebase, with native functionality accessed via plugins. | Mature | T-Mobile, BBC (children's apps), EA Games |
| **NativeScript** | JavaScript, TypeScript | Most application logic and UI shared across platforms within a single JavaScript or TypeScript codebase. | Established | Daily Nanny, Groov, Breethe |

</div>

<p class="text-[0.72rem] text-right mt-2 opacity-80">
Source : <a href="https://kotlinlang.org/docs/multiplatform/cross-platform-mobile-development.html#cross-platform-framework-comparison">kotlinlang.org/docs/multiplatform/cross-platform-mobile-development.html</a>
</p>


---
title: "Use cases pour KMP"
level: 3
---

# [Use cases pour KMP](https://kotlinlang.org/case-studies/?type=multiplatform)

<div class="grid grid-cols-4 gap-3 items-center justify-items-center mt-4">
  <img src="./assets/usecase-01.png" alt="Use case 1" class="max-h-20 rounded shadow" />
  <img src="./assets/usecase-02.png" alt="Use case 2" class="max-h-20 rounded shadow" />
  <img src="./assets/usecase-03.png" alt="Use case 3" class="max-h-20 rounded shadow" />
  <img src="./assets/usecase-04.png" alt="Use case 4" class="max-h-20 rounded shadow" />
  <img src="./assets/usecase-05.png" alt="Use case 5" class="max-h-20 rounded shadow" />
  <img src="./assets/usecase-06.png" alt="Use case 6" class="max-h-20 rounded shadow" />
  <img src="./assets/usecase-07.png" alt="Use case 7" class="max-h-20 rounded shadow" />
  <img src="./assets/usecase-08.png" alt="Use case 8" class="max-h-20 rounded shadow" />
  <img src="./assets/usecase-09.png" alt="Use case 9" class="max-h-20 rounded shadow" />
  <img src="./assets/usecase-10.png" alt="Use case 10" class="max-h-20 rounded shadow" />
  <img src="./assets/usecase-11.png" alt="Use case 11" class="max-h-20 rounded shadow" />
</div>


---
title: "Forces et limites de KMP"
level: 3
---

# Forces et limites de KMP

<div class="ppt-cols-equal text-[0.94rem] mt-2">
<div>

### Forces
- **Adoption progressive** : on peut ne partager qu’un module métier (réseau, BDD, ViewModel) sans réécrire l’UI
- **Performance native** : pas de pont JS ni de moteur embarqué lourd (ART sur Android, binaire LLVM sur iOS)
- **Réutilisation des compétences** : même langage (Kotlin) et même UI (Compose) qu’en Android Moderne

</div>
<div>

### Limites & compromis
- **Outillage iOS** : macOS et Xcode restent nécessaires pour compiler et publier sur l’App Store
- **APIs matérielles spécifiques** (Bluetooth, caméra, capteurs, biométrie) : demandent du code `expect`/`actual`
- **Cible Web (Wasm)** : encore en maturation (taille du binaire, SEO, intégration DOM)

</div>
</div>


---
title: "Compose Multiplatform"
level: 1
---

# Programmation Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 4 : Kotlin Multiplatform</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '2.'">
    <h3>2. Compose Multiplatform</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>


---
title: "Compose Multiplatform"
level: 2
---

# [Compose Multiplatform](https://kotlinlang.org/compose-multiplatform/)

<div class="ppt-cols items-center mt-2">
<div>

- **Compose Multiplatform** est un framework déclaratif qui permet de définir des UI qui peuvent être partagées entre **Android**, **iOS**, **Web** et **Desktop** (via JVM)
- Basé sur **Kotlin** et sur **Jetpack Compose**

<div class="mt-4 flex justify-center">
  <img src="./assets/compose-targets-ui.png" alt="Hello iOS, Web, Android, Desktop" class="ppt-img-card !max-h-44 ppt-diagram-light" />
</div>

</div>
<div class="flex justify-center">
  <img src="./assets/compose-multiplatform-logo.png" alt="Compose Multiplatform" class="ppt-img-card !max-h-72" />
</div>
</div>


---
title: "Plateformes supportées"
level: 2
---

# Plateformes supportées

<div class="flex justify-center items-center mt-4">
  <img src="./assets/compose-supported-platforms.png" alt="Supported platforms: iOS Stable, Android via Jetpack Compose, Desktop, Web Alpha" class="ppt-img-card !max-h-[380px]" />
</div>


---
title: "Référence"
level: 3
---

# Référence

<div class="ppt-cols items-center mt-2">
<div>

- Actuellement **1.10.0**
- [https://github.com/JetBrains/compose-multiplatform](https://github.com/JetBrains/compose-multiplatform/tree/master)

</div>
<div class="flex justify-center">
  <img src="./assets/compose-1-10-0.png" alt="Compose Multiplatform 1.10.0" class="ppt-img-card !max-h-72" />
</div>
</div>


---
title: "Jetpack Compose vs Compose Multiplatform"
level: 2
---

# Jetpack Compose vs Compose Multiplatform

- [Liste des composants](https://www.jetbrains.com/help/kotlin-multiplatform-dev/compose-android-only-components.html) disponibles seulement sur Android

<div class="flex justify-center items-center mt-3">
  <img src="./assets/jetpack-vs-cmp.png" alt="Jetpack Compose by Google vs Compose Multiplatform by JetBrains" class="ppt-img-card !max-h-[350px]" />
</div>


---
title: "Points d’entrée par plateforme"
level: 2
---

# Points d’entrée : lancer `App()` sur chaque cible

Un même composable `@Composable fun App()` défini dans `commonMain` est branché sur chaque plateforme :

<div class="grid grid-cols-2 gap-3 code-2xs mt-2">
<div>

**Android** (`androidMain`) :

```kotlin
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { App() }
    }
}
```

**iOS** (`iosMain`) :

```kotlin
fun MainViewController() = ComposeUIViewController {
    App()
}
```

</div>
<div>

**Desktop JVM** (`jvmMain`) :

```kotlin
fun main() = application {
    Window(onCloseRequest = ::exitApplication, title = "Demo") {
        App()
    }
}
```

**Web Wasm** (`wasmJsMain`) :

```kotlin
@OptIn(ExperimentalComposeUiApi::class)
fun main() {
    ComposeViewport(document.body!!) { App() }
}
```

</div>
</div>


---
title: "Ressources multiplateformes"
level: 2
---

# Ressources multiplateformes (`composeResources`)

<div class="ppt-cols-wide-code items-start mt-2">
<div class="text-[0.94rem]">

- Dans `commonMain`, la classe Android `R.drawable` / `R.string` **n’existe pas**
- Compose Multiplatform fournit un dossier **`commonMain/composeResources/`** (`drawable/`, `values/`, `font/`, `files/`)
- À la compilation, Gradle génère un objet typé **`Res`** utilisable sur **toutes les plateformes** (`painterResource`, `stringResource`, `Font`)

</div>
<div class="code-sm">

```kotlin
// commonMain/kotlin/Header.kt
import org.jetbrains.compose.resources.painterResource
import org.jetbrains.compose.resources.stringResource
import myapp.composeapp.generated.resources.Res
import myapp.composeapp.generated.resources.app_title
import myapp.composeapp.generated.resources.logo

@Composable
fun Header() {
    Row {
        Image(painterResource(Res.drawable.logo), null)
        Text(stringResource(Res.string.app_title))
    }
}
```

</div>
</div>


---
title: "Navigation 3"
level: 2
---

# Navigation 3

- [Navigation 3](https://blog.jetbrains.com/kotlin/2026/01/compose-multiplatform-1-10-0/#navigation-3) est une librairie Compose Multiplatform pour gérer la navigation de façon unifiée même sur les targets non-Android
- *Nav3 recipes* est une [démo](https://terrakok.github.io/nav3-recipes/) de la navigation Nav3 dans le navigateur
- [Guide officiel Navigation 3](https://developer.android.com/guide/navigation/navigation-3)
  - `NavEntry`
  - `NavDisplay`
  - `EntryProvider`


---
title: "ViewModel"
level: 3
---

# [ViewModel](https://kotlinlang.org/docs/multiplatform/compose-viewmodel.html)

<div class="ppt-cols-wide-code items-start mt-2">
<div>

- Compose Multiplatform permet d’utiliser des **ViewModels** directement dans `commonMain` (avec `viewModelScope` et `StateFlow`)
- Combiné avec **Koin** (`koinViewModel()`), le même ViewModel est injecté sur Android, iOS, Desktop et Web

</div>
<div class="code-xs">

```kotlin
// commonMain
class CounterViewModel : ViewModel() {
    private val _count = MutableStateFlow(0)
    val count: StateFlow<Int> = _count.asStateFlow()
    fun inc() { _count.value++ }
}

@Composable
fun CounterScreen(vm: CounterViewModel = koinViewModel()) {
    val count by vm.count.collectAsState()
    Button(onClick = vm::inc) { Text("Compteur : $count") }
}
```

</div>
</div>


---
title: "API Compose spécifique à Desktop"
level: 3
---

# API Compose [spécifique à Desktop](https://www.jetbrains.com/help/kotlin-multiplatform-dev/compose-desktop-components.html)

<div class="ppt-cols items-center mt-2">
<div>

- Fenêtres, boîtes de dialogue, popups
- Menus, menus contextuels
- Barres de défilement
- Tooltips
- Interopérabilité avec **Swing**

</div>
<div class="flex justify-center">
  <img src="./assets/compose-desktop-demo.gif" alt="Compose Desktop Components Demo" class="ppt-img-card !max-h-72" />
</div>
</div>


---
title: "Exemples"
level: 1
---

# Programmation Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 4 : Kotlin Multiplatform</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '3.'">
    <h3>3. Exemples</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>


---
title: "KMP Plugin"
level: 2
---

# KMP Plugin

- Pour **IntelliJ IDEA** et **Android Studio**

<div class="flex justify-center items-center mt-6">
  <img src="./assets/kmp-plugin.png" alt="Kotlin Multiplatform Plugin JetBrains" class="ppt-img-card !max-h-[300px] ppt-diagram-light" />
</div>


---
title: "Création d’un projet KMP"
level: 3
---

# Création d’un projet KMP

<div class="flex justify-center items-center mt-2">
  <img src="./assets/kmp-new-project.png" alt="Assistant New Project Kotlin Multiplatform dans IntelliJ IDEA" class="ppt-img-card !max-h-[410px]" />
</div>


---
title: "Kotlin Multiplatform Wizard"
level: 2
---

# Kotlin Multiplatform Wizard

- Pour créer un projet KMP en ligne, utiliser le **Kotlin Multiplatform Wizard** :
  - [https://kmp.jetbrains.com/](https://kmp.jetbrains.com/)


---
title: "ImageViewer"
level: 2
---

# ImageViewer

<div class="ppt-cols items-center mt-2">
<div>

- Dépôt officiel : [JetBrains/compose-multiplatform/examples/imageviewer](https://github.com/JetBrains/compose-multiplatform/tree/master/examples/imageviewer)
- Live demo Web (Wasm) : [https://zal.im/wasm/iv/](https://zal.im/wasm/iv/)

</div>
<div class="flex justify-center">
  <img src="./assets/imageviewer-demo.png" alt="Compose Multiplatform ImageViewer Desktop et Web" class="ppt-img-card !max-h-80" />
</div>
</div>


---
title: "KMP et IA"
level: 2
---

# KMP et Intelligence Artificielle

<div class="ppt-cols-wide-code items-start mt-2">
<div class="text-[0.93rem]">

- **IA Cloud partagée dans `commonMain`** :
  - Appels REST vers les LLMs via **Ktor Client** + `kotlinx.serialization`
  - **Koog** (JetBrains) est nativement multiplateforme : les agents, outils et prompts sont écrits une seule fois
- **Edge AI abstraite via `expect` / `actual`** :
  - **Android (`androidMain`)** : Gemini Nano (AICore) ou LiteRT-LM
  - **iOS (`iosMain`)** : Apple Foundation Models ou CoreML

</div>
<div class="code-xs">

```kotlin
// commonMain
interface LocalAiEngine {
    suspend fun summarize(text: String): String
}
expect fun createLocalAiEngine(): LocalAiEngine

// androidMain -> Gemini Nano / LiteRT-LM
actual fun createLocalAiEngine(): LocalAiEngine =
    AndroidLiteRtEngine()

// iosMain -> Apple Foundation Models / CoreML
actual fun createLocalAiEngine(): LocalAiEngine =
    IosFoundationModelEngine()
```

</div>
</div>
