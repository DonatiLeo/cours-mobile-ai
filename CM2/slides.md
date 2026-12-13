---
favicon: ./assets/favicon.svg
theme: slidev-theme-mobileai
title: Programmation Mobile et IA — Android Moderne
titleTemplate: '%s — MIAGE Nice'
author: Leo Donati
info: |
  ## Programmation Mobile et IA — Android Moderne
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
    Android Moderne
  </h1>
  <div class="cover-meta">
    <div class="miage">MIAGE</div>
    <div class="year">2026-2027</div>
    <div class="author">Leo Donati</div>
  </div>
</div>


---
title: "Gradle"
level: 1
---

# Programmation Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 2 : Android Moderne</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '8.'">
    <h3>8. Autres librairies</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>


---
title: "ViewModel"
level: 1
---

# Programmation Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 2 : Android Moderne</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '4.'">
    <h3>4. ViewModel</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>


---
title: "ViewModel"
level: 3
---

# ViewModel

<div class="ppt-cols items-center">
<div>

- La classe `ViewModel` offre une façon conseillée de passer l’état à une fonction composable qui va lui déléguer ses variables d’état
- Respecte le principe **UDF** : *Unidirectional Data Flow*

</div>
<div class="flex justify-center">
  <img src="./assets/udf-state-ui-1.png" alt="Unidirectional Data Flow (State / UI)" class="max-h-78 w-auto ppt-diagram-light" />
</div>
</div>


---
title: "Cycle de vie d’un composable"
level: 3
---

# Cycle de vie d’un composable

<div class="text-[0.98rem]">

- Les fonctions composables ont leur propre cycle de vie, qui est indépendant de celui de l'activité. Son cycle de vie est constitué des événements suivants : accéder à la composition, exécuter zéro ou plusieurs recompositions, puis quitter la composition.
- Pour que Compose puisse suivre et déclencher une recomposition, il doit savoir à quel moment l'état a changé. Pour indiquer à Compose qu'il doit suivre l'état d'un objet, celui-ci doit être de type [State](https://developer.android.com/reference/kotlin/androidx/compose/runtime/State?hl=fr) ou [MutableState](https://developer.android.com/reference/kotlin/androidx/compose/runtime/MutableState?hl=fr). Le type `State` est immuable et peut seulement être lu. Un type `MutableState` est modifiable, et autorise les lectures et les écritures.

</div>

<div class="max-w-140 mx-auto mt-3 code-sm">

```kotlin {lines:false}
var revenue by remember { mutableStateOf(0) }
```

</div>

---
title: "UDF : Unique Direction of Flow"
level: 3
---

# UDF : Unique Direction of Flow

<div class="ppt-cols items-center">
<div>

- Principe de séparation entre UI et Données
- Il n’y a qu’une seule direction :
  - Pour les changements d’état
  - Pour les mises à jour de l’UI
- Les UI observent les états

</div>
<div class="flex justify-center">
  <v-switch>
    <template #0>
      <img src="./assets/udf-state-ui-2.png" alt="UDF : STATE -> UI / EVENT" class="max-h-72 w-auto ppt-diagram-light" />
    </template>
    <template #1>
      <img src="./assets/udf-viewmodel-compose.png" alt="UDF : VIEWMODEL -> COMPOSE / EVENT" class="max-h-72 w-auto ppt-diagram-light" />
    </template>
  </v-switch>
</div>
</div>


---
title: "ViewModel"
level: 3
---

# ViewModel

- Le `ViewModel` fait partie de l’architecture **MVVM** (*Model-View-ViewModel*) dans Android.
- Il est conçu pour conserver les données d’une interface utilisateur à travers les changements de configuration, comme les rotations d’écran, sans que les données soient perdues.
- Rôles :
  - Gérer et encapsuler l’état
  - Centraliser la logique métier hors de l’UI
  - Exposer l’état sous forme de `State` ou `Flow` (ou `LiveData`)

---
title: "Exemple"
level: 3
---

# Exemple

<div class="ppt-cols-equal code-2xs">
<div class="flex flex-col gap-2">
<div v-click="1">

```kotlin
class CounterViewModel : ViewModel() {
    // Pas besoin de "var" ici car mutableStateOf rend la valeur mutable
    private val _count = mutableStateOf(0)
    val count: State<Int> = _count

    fun increment() {
        _count.value += 1
    }
}
```

</div>
<div v-click="2">

```kotlin
@Composable
fun CounterScreen(counterViewModel: CounterViewModel = CounterViewModel()) {
    // Obtenons l'état du compteur depuis le ViewModel
    val count by counterViewModel.count

    Column {
        Text("Compteur : $count", style = MaterialTheme.typography.headlineMedium)
        Button(onClick = { counterViewModel.increment() }) {
            Text("Incrémenter")
        }
    }
}
```

</div>
</div>
<div v-click="3">

```kotlin
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            SimpleViewModelTheme {
                Surface(modifier = Modifier.fillMaxSize()) {
                    val counterVM = CounterViewModel()
                    CounterScreen(counterVM)
                }
            }
        }
    }
}
```

</div>
</div>


---
title: "Délégation"
level: 3
---

# Délégation

- En Kotlin le mot-clé **by** permet de **déléguer** certaines fonctionnalités à d’autres objets :
  - **Délégation de propriété**
    - Avec initialisation différée avec `lazy` (seulement quand elle est observée)
    - Avec un `observable` : on surveille et on réagit aux modifications de la propriété
    - Pour déléguer à un `ViewModel`
  - **Délégation de classe**
    - On dit qu’une classe implémente une interface en déléguant son implémentation à un autre objet


---
title: "Délégation de propriété"
level: 3
---

# Délégation de propriété

<div class="ppt-cols-equal code-xs mt-4">
<div>

```kotlin
val pi: Double by lazy {
    println("Calcul de pi...")
    3.14159
}

fun main() {
    println(pi)  // La première fois que pi est appelée, "Calcul de pi..." sera imprimé.
    println(pi) // Cette fois, pi est déjà initialisée, donc pas de recalcul.
}
```

</div>
<div v-click="1">

```kotlin
import kotlin.properties.Delegates

var name: String by Delegates.observable("No Name") { _, old, new ->
    println("Nom changé de $old à $new")
}

fun main() {
    name = "Alice"  // Affiche: Nom changé de No Name à Alice
    name = "Bob"    // Affiche: Nom changé de Alice à Bob
}
```

</div>
</div>


---
title: "Délégation de classe"
level: 3
---

# Délégation de classe

<div class="ppt-cols-equal code-xs mt-4">
<div>

```kotlin
interface Greeter {
    fun greet()
}

class GreeterImpl : Greeter {
    override fun greet() {
        println("Hello from Greeter!")
    }
}
```

</div>
<div>

```kotlin
// Classe qui délègue Greeter à GreeterImpl
class FriendlyPerson(greeter: Greeter) : Greeter by greeter

fun main() {
    val greeter = GreeterImpl()
    val person = FriendlyPerson(greeter)
    person.greet()  // Affiche "Hello from Greeter!"
}
```

</div>
</div>


---
title: "Material"
level: 1
---

# Programmation Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 2 : Android Moderne</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '5.'">
    <h3>5. Material</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>


---
title: "Composable conteneurs"
level: 3
---

# Composable conteneurs

<div class="ppt-cols items-start">
<div>

- Pour placer à l’intérieur plusieurs composables
  - `Column`
  - `Row`
  - `Surface`
  - `Scaffold`
  - `Card`

<div class="code-xs mt-3">

```kotlin {lines:false}
@Composable
inline fun Column(
  modifier: Modifier = Modifier,
  verticalArrangement: Arrangement.Vertical = Arrangement.Top,
  horizontalAlignment: Alignment.Horizontal = Alignment.Start,
  content: @Composable ColumnScope.() -> Unit
)
```

</div>
</div>
<div>
  <img src="./assets/m3-cards.png" alt="Material 3 Cards (Elevated, Filled, Outlined)" class="ppt-img-card !max-h-72 mt-2" />
</div>
</div>


---
title: "Exemples de composables"
level: 3
---

# Exemples de composables

<div class="ppt-cols items-center">
<div>

- `Text`
- `Box`
- `Button`
- `Icon`
- `Image`
- `TextField`
- `ProgressBar`
- `CheckBox`
- `FAB`

</div>
<div>
  <img src="./assets/m3-buttons.png" alt="Material 3 Buttons" class="ppt-img-card !max-h-76" />
</div>
</div>


---
title: "Hiérarchie de composables"
level: 3
---

# Hiérarchie de composables

<div class="flex justify-center mt-4">
  <img src="./assets/composable-hierarchy.png" alt="Hiérarchie de composables (Row, Column, Text, Checkbox)" class="max-h-78 w-auto ppt-diagram-light" />
</div>


---
title: "Material 3"
level: 3
---

# [Material 3](https://m3.material.io/)

- Jetpack Compose permet d’utiliser le système de conception [Material Design](https://developer.android.com/develop/ui/compose/designsystems/material3) de Google
  - la dernière version est [Material 3 Expressive](https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#icons-and-text) depuis mai 2025

<div class="flex justify-center mt-2">
  <img src="./assets/material3-expressive.png" alt="Material 3 Expressive" class="ppt-img-card !max-h-68" />
</div>


---
title: "Ce qu’est Material"
level: 3
---

# Ce qu’est Material

<div class="text-[0.98rem]">

- Material est un *design system* conçu par Google pour offrir
  - une aide pour améliorer l’UX
  - des implémentations de composants d’UI pour
    - Android (notamment via Jetpack Compose)
    - Flutter
    - Web
- **Composants**
  - boutons, icônes, barres d’outils, barres de navigation, FAB
- **Styles**
  - Couleur, élévation, typographie, animations
- **Pour le développeur Android**
  - [Compose Material 3](https://developer.android.com/jetpack/androidx/releases/compose-material3) donne la liste des composants utilisables dans Jetpack Compose

</div>


---
title: "Styles"
level: 3
---

# [Styles](https://m3.material.io/styles)

<div class="text-[0.98rem]">

- Les styles Material permettent d’adapter finement l’aspect (*look & feel*) des composants
- Les modifications passent par le changement du thème Material
- On choisit une palette de couleurs et on leur donne un [rôle](https://m3.material.io/styles/color/roles)
  - rôle **primaire** pour les composants les plus importants de l’UI
  - rôle **secondaire** pour les composants moins importants
  - rôle **secondaire** sert à contraster / s’opposer aux éléments primaires pour montrer un choix, une alternative
  - rôle **Surface** pour les backgrounds
- [Material Theme Builder](https://material-foundation.github.io/material-theme-builder/) est un outil pour définir le thème de votre application, disponible aussi comme plugin [Figma](https://www.figma.com/fr-fr/communaute/file/1035203688168086460/material-3-design-kit)

</div>


---
title: "Rôles de couleurs Material 3"
level: 3
class: visual-slide
---

<img src="./assets/material3-color-roles.png" alt="Rôles de couleurs Material 3" class="ppt-img-card !max-h-112" />


---
title: "Material Theme Builder"
level: 3
class: visual-slide
---

<img src="./assets/material-theme-builder.png" alt="Material Theme Builder" class="ppt-img-card !max-h-112" />


---
title: "MaterialKolor"
level: 3
---

# [MaterialKolor](https://materialkolor.com/)

<div class="flex justify-center">
  <img src="./assets/materialkolor.png" alt="MaterialKolor" class="ppt-img-card !max-h-92" />
</div>


---
title: "Stitch"
level: 3
---

# [Stitch](https://stitch.withgoogle.com/)

- Interface IA de Google pour produire des UI à partir de prompts
- Propose :
  - une palette et un style, des logos, des écrans

<div class="ppt-cols-equal items-center mt-2">
  <div>
    <img src="./assets/stitch-prompt.png" alt="Prompt Stitch" class="ppt-img-card !max-h-56" />
  </div>
  <div>
    <img src="./assets/stitch-style-board.png" alt="Style Board généré par Stitch" class="ppt-img-card !max-h-58" />
  </div>
</div>


---
title: "Interface Stitch — Écrans générés"
level: 3
class: visual-slide
---

<img src="./assets/stitch-workspace.png" alt="Interface Stitch — Écrans générés" class="ppt-img-card !max-h-112" />


---
title: "Composants"
level: 3
---

# [Composants](https://m3.material.io/components)

- Les composants Material sont les éléments constitutifs de l’UI
- Ils vont correspondre aux fonctions composables de Jetpack Compose ou de Compose Multiplatform

<div class="flex justify-center mt-4">
  <img src="./assets/m3-components-buttons.png" alt="Composants Material 3" class="ppt-img-card !max-h-56" />
</div>


---
title: "Icônes"
level: 3
---

# [Icônes](https://fonts.google.com/icons)

- Google offre aussi une bibliothèque d’icônes configurables à télécharger au format XML dans les ressources de l’application Android
- Les icônes sont aussi des fontes
  - on peut changer le poids, le remplissage, le style, la couleur
  - Exemple de styles :

<div class="flex justify-center mt-2">
  <img src="./assets/material-icons-styles.png" alt="Styles d'icônes Material Symbols" class="ppt-img-card !max-h-52" />
</div>


---
title: "Modifier"
level: 3
---

# Modifier

- Les modificateurs permettent de décorer ou augmenter un composable :
  - modifier la taille, position (*layout*), comportement et apparence
  - ajouter des informations comme des labels d’accessibilité
  - gérer l’input de l’utilisateur
  - définir des interactions de haut niveau pour rendre un élément cliquable, scrollable, déplaçable ou zoomable
- L’ordre dans lequel on appelle les fonctions de `Modifier` est important


---
title: "Fonctions de modifier"
level: 3
---

# Fonctions de [modifier](https://developer.android.com/develop/ui/compose/modifiers)

- `padding` : ajoute de l’espace autour d’un élément
- `size` : pour changer la hauteur et largeur du composant
- `fillMaxWidth` : pour occuper tout l’espace horizontal disponible
- `clickable` : rend l’objet cliquable en lui donnant l’expression lambda à exécuter


---
title: "Couches"
level: 1
---

# Programmation Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 2 : Android Moderne</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '6.'">
    <h3>6. Couches</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>


---
title: "Architecture d’Application Recommandée"
level: 3
---

# Architecture d’Application Recommandée

<div class="ppt-cols items-center">
<div>

- Chaque application doit comporter au moins deux couches
  - La couche de *l’interface utilisateur* qui affiche les données d’application à l’écran
  - La *couche de données* qui contient la logique métier de votre application et expose les données de l'application
- On peut ajouter une couche appelée **couche du domaine** pour simplifier les interactions

</div>
<div class="flex justify-center">
  <img src="./assets/arch-overview.png" alt="Architecture d'application recommandée" class="max-h-72 w-auto ppt-diagram-light" />
</div>
</div>


---
title: "Architecture moderne"
level: 3
---

# Architecture moderne

- Cette *architecture d'application moderne* encourage l'utilisation des techniques suivantes :
  - Architecture réactive et multicouche
  - Flux de données unidirectionnel dans toutes les couches de l'application
  - Couche d'UI avec des conteneurs d'état pour gérer la complexité de l'UI
  - Coroutines et flux
  - Bonnes pratiques pour l'injection de dépendances


---
title: "Couche UI"
level: 3
---

# Couche UI

<div class="ppt-cols items-center">
<div>

- Contient les deux éléments suivants :
  - Éléments d'interface utilisateur qui affichent les données à l'écran à l’aide de fonctions composables
  - Conteneurs d’état à l’aide de classes `ViewModel` :
    - Contiennent les données
    - Les exposent à l’interface utilisateur
    - Gèrent la logique

</div>
<div class="flex justify-center">
  <img src="./assets/arch-ui-layer.png" alt="Couche UI" class="max-h-82 w-auto ppt-diagram-light" />
</div>
</div>


---
title: "Conteneurs d’état"
level: 3
---

# Conteneurs d’état

<div class="ppt-cols items-center">
<div>

- Classes responsables de la production de l'état de l'interface utilisateur et contenant la logique nécessaire à cette tâche
- Implémentation type : une instance d'un objet [ViewModel](https://developer.android.com/topic/libraries/architecture/viewmodel?hl=fr)

</div>
<div class="flex justify-center">
  <img src="./assets/arch-state-holders.png" alt="Conteneurs d'état et UDF" class="max-h-74 w-auto ppt-diagram-light" />
</div>
</div>

---
title: "Couche des Données"
level: 3
---

# Couche des Données

<div class="ppt-cols items-center">
<div>

- Contient la *logique métier* :
  - ce qui donne de la valeur à votre application
  - repose sur des règles qui déterminent la manière dont votre application crée, stocke et modifie les données.
- Constituée de **dépôts** (*repositories*) pouvant contenir une ou plusieurs **sources de données**

</div>
<div class="flex justify-center">
  <img src="./assets/arch-data-layer.png" alt="Couche des Données" class="max-h-82 w-auto ppt-diagram-light" />
</div>
</div>


---
title: "SSOT"
level: 3
---

# SSOT

- **Single Source of Truth**
- La SSOT est le *propriétaire* de ces données, et elle seule peut les modifier ou les muter. Pour ce faire, la SSOT expose les données avec un type immuable et, pour les modifier, elle expose des fonctions ou reçoit des événements que d'autres types peuvent appeler.


---
title: "Couche des Données"
level: 3
---

# Couche des Données

<div class="ppt-cols items-center">
<div>

- Contient la *logique métier* :
  - ce qui donne de la valeur à votre application
  - repose sur des règles qui déterminent la manière dont votre application crée, stocke et modifie les données.
- Constituée de **dépôts** (*repositories*) pouvant contenir une ou plusieurs **sources de données**

</div>
<div class="flex justify-center">
  <img src="./assets/arch-data-layer.png" alt="Couche des Données" class="max-h-82 w-auto ppt-diagram-light" />
</div>
</div>


---
title: "Repository"
level: 3
---

# Repository

<div class="ppt-cols-equal text-[0.98rem]">
<div>

- Couche d’architecture utilisée pour gérer l’accès aux données.
  - crucial dans les architectures **MVVM** (*Model-View-ViewModel*) pour séparer la logique métier de la logique d’interface utilisateur.
- Sert de source unique de vérité (*SSOT*) pour les données provenant :
  - D’une API distante
  - D’une BD locale
  - Du cache

</div>
<div>

- **Responsabilités :**
  - Abstraire la source des données
  - Présenter les données au reste de l'application
  - Centraliser les modifications apportées aux données
  - Résoudre les conflits entre plusieurs sources de données
  - Séparer les sources de données du reste de l'application
  - Contenir la logique métier

</div>
</div>


---
title: "Repository et ViewModel"
level: 3
---

# Repository et ViewModel

<div class="ppt-cols-wide-code items-start">
<div>

- Le `ViewModel` est responsable de l’état de l’UI
- Il utilise le `Repository` pour obtenir les données et expose ces données à l’UI via des objets `State` ou `Flow`

</div>
<div class="code-2xs">

```kotlin
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

class UserViewModel(private val repository: UserRepository) : ViewModel() {

    private val _users = MutableStateFlow<List<User>>(emptyList())
    val users = _users.asStateFlow()

    init {
        fetchUsers()
    }

    private fun fetchUsers() {
        viewModelScope.launch {
            _users.value = repository.getUsers()
        }
    }
}
```

</div>
</div>


---
title: "Coroutines"
level: 3
---

# Coroutines

- Les Coroutines sont un *Design Pattern* de concurrence pour simplifier l’écriture de code qui s’exécute de façon asynchrone
  - alternatives aux threads
  - ajoutées à Kotlin dans la version 1.3
- Utilité dans Android
  - gérer les tâches qui prennent du temps (accès à une BD, chargement d’images) sans bloquer l’UI
- Solution recommandée pour la programmation asynchrone dans Android
- <https://developer.android.com/kotlin/coroutines?hl=fr#kts>


---
title: "Fonctionnalités des coroutines"
level: 3
---

# Fonctionnalités des coroutines

<div class="ppt-cols-equal text-[0.95rem]">
<div>

- **Légèreté** : vous pouvez exécuter de nombreuses coroutines sur un seul thread
- **Moins de fuites de mémoire**
- **Résiliation intégrée**
- **Intégration Jetpack** : de nombreuses bibliothèques Jetpack incluent des [extensions](https://developer.android.com/kotlin/ktx?hl=fr) compatibles avec toutes les coroutines.

</div>
<div>

- La classe `ViewModel` inclut un ensemble d’extensions qui fonctionnent directement avec les coroutines

</div>
</div>

<div class="max-w-180 mt-3 code-sm">

```kotlin {lines:false}
dependencies {
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.3.9")
}
```

</div>


---
title: "Coroutine dans un ViewModel"
level: 3
---

# Coroutine dans un ViewModel

<div class="max-w-190 mx-auto mt-3 code-sm">

```kotlin
class LoginViewModel(
    private val loginRepository: LoginRepository
): ViewModel() {

    fun login(username: String, token: String) {
        // Create a new coroutine to move the execution off the UI thread
        viewModelScope.launch(Dispatchers.IO) {
            val jsonBody = "{ username: \"$username\", token: \"$token\"}"
            loginRepository.makeLoginRequest(jsonBody)
        }
    }
}
```

</div>


---
title: "Flux Kotlin"
level: 3
---

# Flux Kotlin

- Dans les coroutines, un *flux* est un type qui peut émettre plusieurs valeurs de manière séquentielle, par opposition aux *fonctions de suspension* qui ne renvoient qu'une seule valeur.
- Par exemple, vous pouvez utiliser un flux pour recevoir les mises à jour en direct d'une base de données.
- Par exemple, <span class="ppt-doc-green">Flow&lt;Int&gt;</span> est un flux qui émet des valeurs entières.
- <https://developer.android.com/kotlin/flow?hl=fr>


---
title: "Concepts dans le flux"
level: 3
---

# Concepts dans le flux

<div class="text-[0.95rem]">

- Un flux est très semblable à un <span class="ppt-doc-green">Iterator</span> qui produit une séquence de valeurs, mais qui utilise des fonctions de suspension pour produire et consommer des valeurs de manière asynchrone.
- Trois entités sont impliquées :
  - un **producteur** qui produit des données qui sont ajoutées au flux
  - un **intermédiaire** (facultatif) qui peut modifier (ou filtrer) en cours de route les valeurs émises par le producteur
  - un **consommateur** qui utilise les données

</div>

<div class="flex justify-center mt-2">
  <img src="./assets/flow-entities.png" alt="Consumer <- Intermediary <- Producer (Flow)" class="max-h-46 w-auto ppt-diagram-light" />
</div>

---
title: "Créer un flux"
level: 3
---

# Créer un flux

<div class="ppt-cols-wide-code">
<div>

- On utilise la fonction [flow](https://kotlinlang.org/api/kotlinx.coroutines/kotlinx-coroutines-core/kotlinx.coroutines.flow/flow.html) de Kotlin pour créer le flux
- Le constructeur `flow` est automatiquement exécuté dans une coroutine
- À l’intérieur du flux la fonction `emit()` émet des données dans le flux

</div>
<div class="code-2xs">

```kotlin
class NewsRemoteDataSource(
    private val newsApi: NewsApi,
    private val refreshIntervalMs: Long = 5000
) {
    val latestNews: Flow<List<ArticleHeadline>> = flow {
        while(true) {
            val latestNews = newsApi.fetchLatestNews()
            emit(latestNews) // Emits the result of the request to the flow
            delay(refreshIntervalMs) // Suspends the coroutine for some time
        }
    }
}

// Interface that provides a way to make network requests with suspend functions
interface NewsApi {
    suspend fun fetchLatestNews(): List<ArticleHeadline>
}
```

</div>
</div>


---
title: "Modifier le flux"
level: 3
---

# Modifier le flux

<div class="ppt-cols-wide-code">
<div>

- Les intermédiaires peuvent utiliser des opérations sur les flux pour modifier le flux de données sans le consommer
- Ici on va transformer le `DataSource` en `Repository` en filtrant en fonction des préférences de l’utilisateur

</div>
<div class="code-xs">

```kotlin
class NewsRepository(
    private val newsRemoteDataSource: NewsRemoteDataSource,
    private val userData: UserData
) {
    val favoriteLatestNews: Flow<List<ArticleHeadline>> =
        newsRemoteDataSource.latestNews
            // Intermediate operation to filter the list of favorite topics
            .map { news -> news.filter { userData.isFavoriteTopic(it) } }
            // Intermediate operation to save the latest news in the cache
            .onEach { news -> saveInCache(news) }
}
```

</div>
</div>

---
title: "Lire un flux"
level: 3
---

# Lire un flux

<div class="ppt-cols-wide-code">
<div>

- Pour obtenir toutes les valeurs du flux à mesure qu'elles sont émises, utilisez [collect](https://kotlinlang.org/api/kotlinx.coroutines/kotlinx-coroutines-core/kotlinx.coroutines.flow/-flow/collect.html)
- C’est une fonction suspendable donc on a intérêt à la lire dans une coroutine

</div>
<div class="code-xs">

```kotlin
class LatestNewsViewModel(
    private val newsRepository: NewsRepository
) : ViewModel() {

    init {
        viewModelScope.launch {
            // Trigger the flow and consume its elements using collect
            newsRepository.favoriteLatestNews.collect { favoriteNews ->
                // Update View with the latest favorite news
            }
        }
    }
}
```

</div>
</div>

---
title: "Room"
level: 3
---

# Room

<div class="ppt-cols-wide-code">
<div>

- **Persistence** : sauvegarde locale des données
- **Room** est une librairie Jetpack qui offre une couche d’abstraction au-dessus de SQLite

</div>
<div class="code-2xs">

```kotlin {lines:false}
dependencies {
    val room_version = "2.6.1"

    implementation("androidx.room:room-runtime:$room_version")

    // If this project uses any Kotlin source, use Kotlin Symbol Processing (KSP)
    ksp("androidx.room:room-compiler:$room_version")

    // If this project only uses Java source, use the Java annotationProcessor
    annotationProcessor("androidx.room:room-compiler:$room_version")

    // optional - Kotlin Extensions and Coroutines support for Room
    implementation("androidx.room:room-ktx:$room_version")

    // optional - RxJava2 / RxJava3 / Guava support for Room
    implementation("androidx.room:room-rxjava2:$room_version")
    implementation("androidx.room:room-rxjava3:$room_version")
    implementation("androidx.room:room-guava:$room_version")
}
```

</div>
</div>


---
title: "Composants de Room"
level: 3
---

# Composants de Room

<div class="ppt-cols items-center">
<div>

- Trois principaux composants :
  - la classe **database** qui représente la BD
  - les **Data Entities** qui représentent les tables dans la BD
  - le **DAO** (*Data Access Object*) qui offre les méthodes que l’app peut appeler pour accéder aux données : `query`, `update`, `insert`, `delete`

</div>
<div class="flex justify-center">
  <img src="./assets/room-architecture.png" alt="Architecture de Room" class="max-h-82 w-auto ppt-diagram-light" />
</div>
</div>


---
title: "Entités"
level: 3
---

# Entités

- L’entité doit contenir des champs pour chaque colonne de la table
  - Doit avoir au moins une clé primaire
- L’annotation `@ColumnInfo` permet de changer le nom de la colonne par rapport au nom de l’attribut
- <https://developer.android.com/training/data-storage/room/defining-data>

<div class="max-w-170 mx-auto mt-2 code-sm">

```kotlin {lines:false}
@Entity
data class User(
    @PrimaryKey val uid: Int,
    @ColumnInfo(name = "first_name") val firstName: String?,
    @ColumnInfo(name = "last_name") val lastName: String?
)
```

</div>


---
title: "DAO"
level: 3
---

# DAO

<div class="max-w-185 mx-auto mt-1 code-xs">

```kotlin {lines:false}
@Dao
interface UserDao {
    @Query("SELECT * FROM user")
    fun getAll(): List<User>

    @Query("SELECT * FROM user WHERE uid IN (:userIds)")
    fun loadAllByIds(userIds: IntArray): List<User>

    @Query("SELECT * FROM user WHERE first_name LIKE :first AND " +
           "last_name LIKE :last LIMIT 1")
    fun findByName(first: String, last: String): User

    @Insert
    fun insertAll(vararg users: User)

    @Delete
    fun delete(user: User)
}
```

</div>


---
title: "BD"
level: 3
---

# BD

- L’annotation `@Database` doit citer toutes les entités de la base
- La classe doit être abstraite et hériter de `RoomDatabase`
- Pour toute classe de DAO associée à la BD il faut une méthode abstraite sans arguments qui renvoie une instance de la classe de DAO

<div class="max-w-165 mx-auto mt-3 code-sm">

```kotlin {lines:false}
@Database(entities = [User::class], version = 1)
abstract class AppDatabase : RoomDatabase() {
    abstract fun userDao(): UserDao
}
```

</div>


---
title: "Utilisation"
level: 3
---

# Utilisation

<div class="text-[0.95rem]">

- Après avoir défini les entités, les DAO et la BD, le code suivant crée une instance de la BD :

</div>

<div class="max-w-165 mx-auto code-xs">

```kotlin {lines:false}
val db = Room.databaseBuilder(
    applicationContext,
    AppDatabase::class.java, "database-name"
).build()
```

</div>

<div class="text-[0.95rem] mt-2">

- À partir de la BD on récupère le DAO via la méthode abstraite et ensuite on fait les requêtes :

</div>

<div class="max-w-165 mx-auto code-xs">

```kotlin {lines:false}
val userDao = db.userDao()
val users: List<User> = userDao.getAll()
```

</div>


---
title: "Navigation"
level: 1
---

# Programmation Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 2 : Android Moderne</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '7.'">
    <h3>7. Navigation</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>


---
title: "NavController"
level: 3
---

# NavController

<div class="ppt-cols items-center">
<div>

- Élément central de la navigation
  - Contient le graphe de Navigation
  - Propose des méthodes pour que l’app se déplace entre les destinations
  - Garde la trace des destinations visitées

</div>
<div class="code-sm">

```kotlin
//Création du composant de navigation
val navController = rememberNavController()
```

</div>
</div>

---
title: "Créer le graphe des destinations"
level: 3
---

# Créer le graphe des destinations

<div class="ppt-cols-equal">
<div>

- Il y a 3 types de destinations :
  - **Hosted** : la destination recouvre totalement le host – pour la navigation entre écrans
  - **Dialog** : la destination se superpose à la précédente – pour les alertes et les formulaires
  - **Activity** : point de sortie du graphe de destinations vers une nouvelle activité

</div>
<div>

- **Création du Graphe**
  - En créant le `NavHost`
  - Par programme en utilisant la méthode `createGraph` de `NavController`

</div>
</div>

---
title: "NavHost"
level: 3
---

# NavHost

<div class="ppt-cols-equal text-[0.95rem]">
<div>

- C’est un composable qui se place là où l’on veut naviguer entre destinations (typiquement un `Scaffold`)
- Arguments :
  - `navController`
  - `startDestination`
  - `modifier`

</div>
<div>

- **Lambda :**
  - Des appels répétés de la méthode `composable()` de `NavGraphBuilder` qui définissent les routes.
- **Route**
  - Une `String` correspondant à une destination ou n’importe quel type `@Serializable`
- `navGraphBuilder.composable()` :
  - Appelle le Composable destination
  - Passe à chaque destination la méthode qui provoque la navigation vers une nouvelle destination (`navController.navigate`)
  - A accès à la route destination

</div>
</div>

---
title: "Routes"
level: 3
---

# Routes

<div class="ppt-cols-equal">
<div>

- Historiquement les routes étaient des `String` sous la forme d’URI
  - Il fallait récupérer dans l’URI les informations sur les arguments
  - Source d’erreurs
  - Textes en dur

</div>
<div>

- **Type-Safe Route**
  - Les routes sont représentées par des objets ou des classes sérialisables
  - Les attributs des objets sont les paramètres qui sont passés à la destination
  - La destination récupère ces données avec la méthode `toRoute` du `backStack`

</div>
</div>


---
title: "Exemple"
level: 3
---

# Exemple

<div class="ppt-cols code-2xs">
<div>

```kotlin
enum class NavigationScreen {
    Start,
    Detail,
    Summary
}

@Composable
fun Destination1() {}

@Composable
fun Destination2() {}

@Composable
fun Destination3() {}
```

</div>
<div>

```kotlin
@Composable
fun ExempleApp(
    navController: NavHostController = rememberNavController()
) {

    Scaffold( ) {
        innerPadding ->
        NavHost(
            navController = navController,
            startDestination = NavigationScreen.Start.name,
            modifier = Modifier
                .padding(innerPadding)
        ) {
            composable(route = NavigationScreen.Start.name) {
                Destination1(
                    ...
                 )
            }
            composable(route = NavigationScreen.Detail.name) {
                Destination2(
                    ...
                )
            }
            composable(route = NavigationScreen.Summary.name) {
                Destination3(
                    ...
                )
            }
        }
    }
}
```

</div>
</div>


---
title: "Navigation 3"
level: 3
---

# [Navigation 3](https://developer.android.com/guide/navigation/navigation-3)

- **Navigation 3** est la nouvelle bibliothèque de navigation pour Jetpack Compose (blog de [mai 2025](https://android-developers.googleblog.com/2025/05/announcing-jetpack-navigation-3-for-compose.html), [v1.0 en nov. 2025](https://android-developers.googleblog.com/2025/11/jetpack-navigation-3-is-stable.html))
- Gros changements :
  - gestion fine du **backstack** qui contient des clés vers le contenu
- **NavEntry** contrôle comment l’état du backstack est affiché :
  - classe qui contient une fonction composable
- **NavDisplay** est une fonction composable où a lieu la navigation
- **entryProvider** ajoute une entrée au catalogue des destinations


---
title: "Architecture Navigation 3 (Back stack, NavDisplay, Entry provider)"
level: 3
class: visual-slide
---

<img src="./assets/nav3-architecture.png" alt="Architecture Navigation 3 (Back stack, NavDisplay, Entry provider)" class="max-h-110 w-auto ppt-diagram-light" />


---
title: "navDisplay"
level: 3
---

# navDisplay

<div class="ppt-cols-equal">
<div>

- `NavDisplay` est la fonction composable qui observe un ensemble de clés qui représentent des écrans
  - **NavEntry**
- C’est la recomposition de `NavDisplay` qui produit la navigation

</div>
<div>

- C’est en agissant sur le `backStack` que l’on provoque les transitions
  - en ajoutant des clés
  - en enlevant des clés

</div>
</div>


---
title: "Core Navigation 3 libraries"
level: 3
class: visual-slide
---

<div class="w-full max-w-205 code-2xs">

```toml [gradle/libs.versions.toml] {lines:false}
[versions]
nav3Core = "1.0.1"
lifecycleViewmodelNav3 = "2.11.0-alpha02"
kotlinSerialization = "2.2.21"
kotlinxSerializationCore = "1.9.0"
material3AdaptiveNav3 = "1.3.0-alpha09"

[libraries]
# Core Navigation 3 libraries
androidx-navigation3-runtime = { module = "androidx.navigation3:navigation3-runtime", version.ref = "nav3Core" }
androidx-navigation3-ui = { module = "androidx.navigation3:navigation3-ui", version.ref = "nav3Core" }

# Optional add-on libraries
androidx-lifecycle-viewmodel-navigation3 = { module = "androidx.lifecycle:lifecycle-viewmodel-navigation3", version.ref = "lifecycleViewmodelNav3" }
kotlinx-serialization-core = { module = "org.jetbrains.kotlinx:kotlinx-serialization-core", version.ref = "kotlinxSerializationCore" }
androidx-material3-adaptive-navigation3 = { group = "androidx.compose.material3.adaptive", name = "adaptive-navigation3", version.ref = "material3AdaptiveNav3" }

[plugins]
# Optional plugins
jetbrains-kotlin-serialization = { id = "org.jetbrains.kotlin.plugin.serialization", version.ref = "kotlinSerialization"}
```

</div>


---
title: "Avec Navigation 3"
level: 3
---

# Avec Navigation 3

<div class="ppt-cols-equal items-start">
<div class="code-2xs">

```kotlin {all|17|all} {lines:false}
@Composable
fun MyNewApp() {
    // Je crée le backstack en l'initialisant avec la route de départ
    val backStack = remember { mutableStateListOf<Any>(PizzaList) }

    NavDisplay(
        backStack = backStack,
        onBack = {
            backStack.removeRange(backStack.size - 1, backStack.size)
        },
        entryProvider = { key ->
            when (key) {
                is PizzaList -> NavEntry(key) {
                    PizzaMenu(
                        DataSource().loadPizzas(),
                        modifier = Modifier.fillMaxSize().padding(16.dp),
                        backStack = backStack
                    )
                }
                is PizzaRoute -> NavEntry(key) {
                    DetailPizza(
                        pizza = DataSource().loadPizza(key.idPizza),
                        modifier = Modifier.fillMaxSize().padding(16.dp)
                    )
                }
                else -> throw IllegalArgumentException("Unknown key: $key")
            }
        }
    )
}
```

</div>
<div>
  <div v-click="2" class="border-2 border-red-500 rounded-lg px-3 py-2 text-[0.92rem] mb-2">
    Dans <strong>PizzaMenu</strong> c’est en ajoutant une clé au <code>backStack</code> que l’on provoque la navigation via la recomposition de <strong>NavDisplay</strong>
  </div>

  <div v-click="3" class="code-2xs">

```kotlin {all|4|11} {lines:false}
@Composable
fun PizzaMenu(
    menu : List<Pizza>,
    backStack: SnapshotStateList<Any>,
    modifier: Modifier = Modifier
) {
    LazyColumn(modifier = modifier) {
        items(menu) {
                pizza -> PizzaCard(
                        pizza = pizza,
                        onClickPizza = { backStack.add(PizzaRoute(menu.indexOf(pizza))) },
                        modifier = Modifier.padding(16.dp))
        }
    }
}
```

  </div>
</div>
</div>


---
title: "Autres librairies"
level: 1
---

# Programmation Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>• Partie II : Android Moderne</p>
    <ol>
      <li><Link to="3">Gradle</Link></li>
      <li><Link to="14">Activité</Link></li>
      <li><Link to="18">Composables</Link></li>
      <li><Link to="41">Material</Link></li>
      <li><Link to="60">Couches</Link></li>
      <li><Link to="84">Navigation</Link></li>
      <li class="active"><Link to="97">Autres librairies</Link></li>
    </ol>
  </div>
  <div class="agenda-right">
    <ul>
      <li><Link to="97">7.1 KTOR</Link></li>
      <li><Link to="101">7.2 KOIN</Link></li>
      <li><Link to="103">7.3 COIL</Link></li>
      <li><Link to="104">7.4 Exposed</Link></li>
      <li><Link to="106">7.5 KoTest</Link></li>
    </ul>
  </div>
</div>


---
title: "Ktor"
level: 3
---

<div class="ppt-title-bar">
  <img src="./assets/ktor-logo.png" alt="Ktor" class="ppt-title-logo" />
  <h1><a href="https://ktor.io/" target="_blank" rel="noopener noreferrer">Ktor</a></h1>
</div>

- Ktor est le framework JetBrains pour construire des applications asynchrones
  - [côté serveur](https://ktor.io/docs/server-create-a-new-project.html)
  - [côté client](https://ktor.io/docs/client-create-new-application.html)
- Actuellement version `3.6.0`
  - basé sur les coroutines Kotlin
- Open source
- Multiplateforme


---
title: "Ktor côté client"
level: 3
---

# Ktor côté client

<div class="ppt-cols">
<div class="text-[0.95rem]">

- **Objectifs**
  - proposer un client HTTP asynchrone pour faire des requêtes et gérer les réponses
  - opérations CRUD
- **Plugins offerts**
  - authentification
  - sérialisation JSON
  - Logging
- **Classe `HttpClient`**
  - méthodes (`suspend`) `get`, `post`, `put`
  - gestion des cookies
  - uploader des fichiers

</div>
<div v-click class="code-xs mt-2">

```kotlin {lines:false}
import io.ktor.client.*
import io.ktor.client.engine.cio.*
import io.ktor.client.request.*
import io.ktor.client.statement.*

suspend fun main() {
    val client = HttpClient(CIO)
    val response: HttpResponse = client.get("https://ktor.io/")
    println(response.status)
    client.close()
}
```

</div>
</div>


---
title: "Ktor côté serveur"
level: 3
---

# Ktor côté serveur

- **Objectif**
  - créer un serveur HTTP qui gère des requêtes et produit des réponses
  - mettre en place une API RESTful
  - créer un site web
  - créer une application WebSocket
  - intégrer une base de données


---
title: "Créer un projet Ktor"
level: 3
---

# Créer un projet Ktor

- On passe par le [Ktor Project Generator](https://start.ktor.io/settings)
- On télécharge le `.zip` et on lance le serveur avec `gradlew`

<div class="flex justify-center mt-2">
  <img src="./assets/ktor-generator.png" alt="Ktor Project Generator" class="ppt-img-card !max-h-72" />
</div>


---
title: "Koin"
level: 3
---

<div class="ppt-title-bar">
  <img src="./assets/koin-logo.png" alt="Koin" class="ppt-title-logo" />
  <h1><a href="https://insert-koin.io/" target="_blank" rel="noopener noreferrer">Koin</a></h1>
</div>

- *Dependency Injection Framework* (DI)
- Rappel : injection manuelle de dépendance

<div class="max-w-170 mx-auto mt-4 code-sm">

```kotlin
// La voiture reçoit son moteur : facile à remplacer ou tester
class Voiture(private val moteur: Moteur)
```

</div>


---
title: "DI avec Koin"
level: 3
---

# DI avec Koin

<div class="ppt-cols-equal code-2xs items-start mt-1">
<div v-click="1">

```kotlin
//Dans le module on déclare les dépendances et comment les résoudre
val appModule = module {
    // single : crée une instance unique (Singleton)
    single { Moteur() }

    // factory : crée une nouvelle instance à chaque demande
    // get() résout automatiquement la dépendance (ici Moteur)
    factory { Voiture(get()) }
}
```

</div>
<div class="flex flex-col gap-2">
<div v-click="2">

```kotlin
//On initialise le conteneur au démarrage de l'application (ex. dans main() ou la classe Application sur Android) :
startKoin {
    modules(appModule)
}
```

</div>
<div v-click="3">

```kotlin
//On récupère la dépendance via l'extension inject() ou get() :
class Atelier : KoinComponent {
    // Injecté dès le premier appel
    val voiture: Voiture by inject()
}
```

</div>
</div>
</div>


---
title: "COIL"
level: 3
---

<div class="ppt-title-bar">
  <img src="./assets/coil-logo.png" alt="COIL" class="ppt-title-logo light-badge" />
  <h1><a href="https://coil-kt.github.io/coil/" target="_blank" rel="noopener noreferrer">COIL</a></h1>
</div>

- **Coroutine Image Loader**
- Librairie pour charger et afficher des images
- Pour Android et Compose Multiplatform
- *Kotlin-first*
  - utilise nativement les coroutines


---
title: "Exposed"
level: 3
---

<div class="ppt-title-bar">
  <img src="./assets/exposed-logo.png" alt="Exposed" class="ppt-title-logo" />
  <h1>Exposed</h1>
</div>

- Une librairie SQL Kotlin développée par JetBrains
  - DSL pour écrire des requêtes
  - ORM
  - DAO
- Plutôt orienté côté serveur (Ktor)
- Côté client on préfère **Room**


---
title: "Exemple"
level: 3
---

# Exemple

<div class="max-w-180 mx-auto code-xs mt-1">

```kotlin
// Create
object Passenger : IntIdTable("passengers") {
    val name = text("name")
    val email = text("email").uniqueIndex()
}

object TaxiRide : Table("taxi_rides") {

    val rideId = integer("ride_id").autoIncrement()
    val passengerId = reference("passenger_id", Passenger.id)

    val pickupLocation = text("pickup_location")
    val price = decimal("price", 10, 2)

    val status = text("status").nullable().default("requested")

    override val primaryKey = PrimaryKey(rideId)
}
```

</div>


---
title: "Kotest"
level: 3
---

<div class="ppt-title-bar">
  <img src="./assets/kotest-logo.png" alt="Kotest" class="ppt-title-logo light-badge" />
  <h1><a href="https://kotest.io/" target="_blank" rel="noopener noreferrer">Kotest</a></h1>
</div>

- Framework de test pour Kotlin
- Riche bibliothèque d’assertions
- Totalement KMP (*Kotlin Multiplatform*)


---
title: "kermit"
level: 3
---

# [kermit](https://kermit.touchlab.co/)

- Bibliothèque de logging KMP
- Les éléments de log de Kotlin deviennent des fonctions composables
- Trois objets :
  - `Logger` envoie les logs à une instance de `LogWriter`
  - `LogWriter` envoie le message sur la sortie de log
  - `Severity` définit la sévérité du message du `Logger`
