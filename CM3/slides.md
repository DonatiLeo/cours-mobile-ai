---
favicon: ./assets/favicon.svg
theme: slidev-theme-mobileai
title: Programmation Mobile et IA — Kotlin et IA
titleTemplate: "%s — MIAGE Nice"
author: Leo Donati
info: |
  ## Programmation Mobile et IA — Kotlin et IA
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
    Kotlin et IA
  </h1>
  <div class="cover-meta">
    <div class="miage">MIAGE</div>
    <div class="year">2026-2027</div>
    <div class="author">Leo Donati</div>
  </div>
</div>

---
title: "IA et Smartphone"
level: 1
---

# Programmation Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 3 : Kotlin et IA</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '1.'">
    <h3>1. IA et Smartphone</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "IA et smartphones"
level: 2
---

# IA et smartphones

<div class="ppt-cols items-center">
<div>

- L’intégration de l’intelligence artificielle dans les smartphones a marqué une avancée majeure dans l’évolution des technologies mobiles, transformant les téléphones en véritables assistants personnels intelligents.
- Origine :
  - **SIRI** développée par Apple en 2011
  - Adam Cheyer, Luc Julia (Wikipedia)

</div>
<div class="flex justify-center">
  <img src="./assets/siri-logo.jpg" alt="Siri" class="ppt-img-card !max-h-56" />
</div>
</div>

---
title: "Assistants vocaux"
level: 2
---

# Assistants vocaux

- Siri a été le premier assistant vocal grand public intégré dans un smartphone
- Tâches basiques au début
  - Envoyer un message
  - Appeler un contact
  - Lancer une recherche sur Internet
- Puis ont suivi :
  - Google avec Google Now puis Google Assistant
  - Amazon avec Alexa
  - Microsoft avec Cortana

---
title: "Apparition du Machine Learning"
level: 2
---

# Apparition du Machine Learning

<div class="ppt-cols items-start">
<div class="text-[0.98rem]">

- Inclusion de puces conçues pour les algorithmes du ML
- **Apple** : 2017 puce A11 Bionic avec l’iPhone 8
- **Qualcomm** (avec Snapdragon 845) a intégré des unités de traitement neuronal (**NPU**) dans les processeurs mobiles
  - Reconnaissance faciale
  - Amélioration des photos
  - Réalité augmentée
- **TPU** développé par Google
  - Spécialisé dans les calculs liés au Deep Learning

</div>
<div class="flex justify-center mt-8">
  <img src="./assets/npu-chip.png" alt="Puce NPU" class="ppt-img-card !max-h-58" />
</div>
</div>

---
title: "IA et Photographie"
level: 2
---

# IA et Photographie

- L’impact de l’IA est particulièrement visible dans la photographie mobile avec des algorithmes de traitement d’image avancés
  - Détection automatique des types de scènes, de personnes
  - Ajustement de l’exposition
  - Amélioration des couleurs
  - Effets
- Google a été à l’avant-garde avec son Pixel et son traitement d’image assisté par l’IA, tandis qu’Apple et Samsung ont rapidement suivi avec des fonctionnalités similaires dans leurs appareils.

---
title: "Personnalisation de l’UX"
level: 3
---

# Personnalisation de l’UX

- Les OS mobiles comme iOS et Android utilisent l’IA pour apprendre les habitudes de l’utilisateur et suggérer des actions basées sur les comportements passés :
  - prédire quelles applications ouvrir en fonction du moment de la journée,
  - proposer des réponses aux messages reçus,
  - recommander des raccourcis pour les actions fréquentes,
  - ajuster les paramètres de notification pour minimiser les distractions.

---
title: "Apple Intelligence"
level: 2
---

# Apple Intelligence

- Système d’intelligence personnelle qui tire parti de la puissance des puces Apple
  - comprendre et créer des textes ainsi que des images,
  - effectuer des actions dans les apps,
  - se baser sur le contexte personnel pour simplifier et accélérer les tâches quotidiennes
- Disponible avec iOS 18.1, iPadOS 18.1 et macOS Sequoia 15.1
- [Communiqué de presse : 28 octobre 2024](https://www.apple.com/fr/newsroom/2024/10/apple-intelligence-is-available-today-on-iphone-ipad-and-mac/)

---
title: "Outils IA"
level: 1
---

# Programmation Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 3 : Kotlin et IA</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '2.'">
    <h3>2. Outils IA</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Assistant du développeur"
level: 2
---

# Assistant du développeur

<div class="ppt-cols items-start">
<div>

- Tous les IDE JetBrains intègrent un plugin Copilot et Gemini + Assistant [JUNIE](https://junie.jetbrains.com/)
- Depuis Narwhal / Rabbit 2, [Android Studio](https://developer.android.com/studio/preview/gemini?hl=fr) propose [BYOA](https://developer.android.com/blog/posts/build-your-way-use-any-ai-agent-of-your-choice-in-android-studio) après BYOK

<div class="mt-3">
  <img src="./assets/android-studio-byoa.png" alt="Android Studio BYOA Agents" class="ppt-img-card !max-h-46" />
</div>
</div>
<div class="flex justify-center">
  <v-switch>
    <template #0>
      <img src="./assets/gemini-studio-welcome.png" alt="Gemini in Android Studio" class="ppt-img-card !max-h-92" />
    </template>
    <template #1>
      <img src="./assets/gemini-studio-scaffold.png" alt="Réponse Gemini sur Scaffold" class="ppt-img-card !max-h-92" />
    </template>
  </v-switch>
</div>
</div>

---
title: "Utiliser un LLM dans une app"
level: 2
---

# Utiliser un LLM dans une app

- Multiplicité de serveurs de LLM (Gemini, OpenAI, Anthropic, …)
  - chacun offre son SDK
- Mais :
  - syntaxes différentes
  - langages ciblés différents (principalement Python et JS)
  - évolutions et modifications fréquentes de l’API
- **Question :**
  - Comment avoir du code portable et évolutif capable d’interroger des LLM différents ?

---
title: "LM Studio"
level: 2
---

# LM Studio

- **LM Studio** est un logiciel qui permet aux utilisateurs d’exécuter des (petits) LLM directement sur leurs ordinateurs personnels.
- Il est conçu pour simplifier l’accès aux modèles de langage avancés, comme ceux utilisés pour la génération de texte, la traduction, ou le traitement de données conversationnelles, sans avoir besoin de dépendre de serveurs distants ou de services cloud.
- On peut charger les modèles publics à partir de [Hugging Face](https://huggingface.co/)
- LM Studio permet de lancer un serveur local que l’on peut interroger avec l’API OpenAI

---
title: "LM Studio"
level: 3
---

# LM Studio

<div class="flex justify-center mt-1">
  <img src="./assets/lm-studio.png" alt="LM Studio" class="ppt-img-card !max-h-94" />
</div>

---
title: "Ollama"
level: 2
---

<div class="ppt-title-bar">
  <img src="./assets/ollama-logo.png" alt="Ollama" class="ppt-title-logo light-badge" />
  <h1>Ollama</h1>
</div>

- **[Ollama](https://ollama.com)** est un **logiciel gratuit** qui permet de **faire tourner des modèles d’intelligence artificielle (IA) localement**, sans passer par le cloud.
  - Ollama installe une petite **infrastructure serveur locale** (souvent sur le port <span class="ppt-doc-green">11434</span>)
  - On peut ensuite **lancer des modèles** en ligne de commande :

<div class="max-w-120 mx-auto my-3 code-sm">

```bash {lines:false}
ollama run gemma4
```

</div>

- On peut l’utiliser comme une API locale sur <http://127.0.0.1:11434>

---
title: "Hugging Face Hub"
level: 2
class: visual-slide
---

<img src="./assets/huggingface-hub.png" alt="Hugging Face Hub" class="ppt-img-card !max-h-112" />

---
title: "Kaggle"
level: 3
---

# [Kaggle](https://www.kaggle.com/models)

<div class="flex justify-center mt-1">
  <img src="./assets/kaggle-models.png" alt="Kaggle Models" class="ppt-img-card !max-h-94" />
</div>

---
title: "Github Models on Marketplace"
level: 2
---

# Github Models on Marketplace

- [GitHub Models Marketplace](https://github.com/marketplace/models)
- Des tas de LLM hébergés sur Azure
  - OpenAI
  - Microsoft Phi-3.5
  - Meta Llama
  - Mistral
- Chacun :
  - avec un playground interactif
  - accès via API REST
  - Clé API = *Personal Access Token* du compte GitHub

---
title: "GitHub Models Marketplace — Ministral 3B"
level: 3
class: visual-slide
---

<img src="./assets/github-models-ministral.png" alt="GitHub Models Marketplace — Ministral 3B" class="ppt-img-card !max-h-110" />

---
title: "Google AI"
level: 1
---

# Programmation Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 3 : Kotlin et IA</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '3.'">
    <h3>3. Google AI</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Google AI"
level: 2
---

# [Google AI](https://ai.google)

<div class="text-[0.94rem]">

- [Google AI Studio](https://aistudio.google.com/)
  - Développeurs, étudiants — Prototypage IA générative, *prompt engineering*
- [API Gemini](https://gemini.google.com)
  - Développeurs intégration IA — Utiliser les LLM multimodaux, intégrer l’IA dans l’app
- [Google Labs](https://labs.google)
  - Expérimentation UI de modèles IA
- [Google DeepMind](https://deepmind.google)
  - Document AI, Vision AI, Translation API, Speech-to-Text, Flow
- [Vertex AI](https://cloud.google.com/vertex-ai/generative-ai/docs)
  - Pour Data Scientist, Ingénieur ML — Construire/déployer des modèles ML - pipelines MLOps
- [ML Kit](https://developers.google.com/ml-kit?hl=fr) :
  - Ensemble de packages développés par Google pour le Machine Learning sur mobile

</div>

---
title: "Google AI Studio"
level: 3
---

# Google AI Studio

<div class="flex justify-center mt-1">
  <img src="./assets/google-ai-studio.png" alt="Google AI Studio" class="ppt-img-card !max-h-92" />
</div>

---
title: "Famille Gemini"
level: 3
---

# Famille Gemini

<div class="ppt-cols items-start">
<div class="text-[0.96rem]">

- **LLM multimodal**
  - Gemini Pro et Gemini Flash : modèles multimodaux
  - Derniers modèles : Gemini 4 Argon
- **Modèles ouverts [Gemma](https://ai.google.dev/gemma/docs/core?hl=fr) :**
  - conçus pour une exécution locale ou embarquée
  - [Gemma 4](https://deepmind.google/models/gemma/gemma-4/) : raisonnement + agentique (E2B, E4B, …)
  - [EmbeddingGemma 2](https://blog.google/innovation-and-ai/technology/developers-tools/embeddinggemma-2/)
- **Modèles Vidéo & Image**
  - [Veo](https://deepmind.google/models/veo/)
  - [Imagen](https://deepmind.google/models/imagen/)
  - [Nano Banana](https://developers.googleblog.com/en/introducing-gemini-2-5-flash-image/)

</div>
<div class="flex flex-col items-center gap-4 mt-4">
  <img src="./assets/gemini-icon.png" alt="Gemini" class="h-16 w-auto rounded-xl shadow" />
  <img src="./assets/gemma-4-logo.png" alt="Gemma 4" class="max-h-16 w-auto rounded-lg shadow" />
</div>
</div>

---
title: "Antigravity"
level: 2
---

<div class="ppt-title-bar">
  <img src="./assets/antigravity-logo.png" alt="Google Antigravity" class="ppt-title-logo light-badge" />
  <h1>Antigravity</h1>
</div>

<div class="ppt-cols items-center">
<div>

- Depuis [novembre 2025](https://antigravity.google/)
- IDE qui permet d’orchestrer des agents qui travaillent ensemble pour faire du code
- Intègre un navigateur Chrome pour que les agents testent les sites

</div>
<div>
  <img src="./assets/antigravity-agent-manager.png" alt="Antigravity Agent Manager" class="ppt-img-card !max-h-86" />
</div>
</div>

---
title: "agy"
level: 3
---

# agy

<div class="flex justify-center mb-3">
  <img src="./assets/agy-cli.png" alt="Antigravity CLI (agy)" class="max-h-46 w-auto ppt-diagram-light" />
</div>

<div class="ppt-cols-equal max-w-160 mx-auto">
<div>

**Antigravity CLI**

- `/model`
- `/agents`
- `/btw`
- `/mcp`

</div>
<div>

<br />

- `/usage`
- `/browser`
- `/plan`
- `/grill-me`
- `/learn`

</div>
</div>

---
title: "android cli"
level: 3
---

# [android cli](https://developer.android.com/tools/agents/android-cli)

- Permet de créer rapidement une application Android ou KMP à la main ou via un outil agentique
  - configuration du SDK Android
  - configuration de l’outil de build et des dépendances
  - créer des projets à partir de modèles
  - gérer les appareils virtuels
  - afficher les aperçus Jetpack Compose sous forme d’image
  - analyser les APK, les tester
- Donne aux agents accès à la base de connaissances Android (**android skills**)

---
title: "android skills"
level: 3
---

# [android skills](https://developer.android.com/tools/agents/android-skills)

- Un [repository GitHub](https://goo.gle/android-skills) héberge la totalité des compétences Android
- [Liste des skills](https://developer.android.com/tools/agents/android-skills/browse) ici :
  - migrer XML vers Compose, Java vers Kotlin
  - mise à jour d’AGP
  - utiliser des frameworks récents comme Navigation 3
  - rendre l’UI plus moderne
  - utiliser la caméra
  - utiliser ML Kit ou LiteRT
- Dans Android Studio on peut directement activer un skill avec `@skill-name`

---
title: "Stitch"
level: 3
---

# [Stitch](https://stitch.withgoogle.com/)

<div class="flex justify-center">
  <img src="./assets/stitch-pizza-project.png" alt="Stitch — Prototype d'application Pizza" class="ppt-img-card !max-h-92" />
</div>

---
title: "Gemini API Starter"
level: 3
---

# Gemini API Starter

<div class="ppt-cols-3 items-center mt-2">
<div>

- Starter kit Gemini qui utilise Firebase AI
- Un *Setup Wizard* lie votre compte Google AI à Firebase
- Crée un projet Firebase associé à l’app Android

</div>
<div class="flex flex-col items-center gap-3">
  <img src="./assets/rabbit-illustration.png" alt="Illustration" class="h-28 w-auto rounded-lg shadow" />
  <img src="./assets/gemini-starter-card.png" alt="Gemini API Template" class="h-52 w-auto ppt-diagram-light" />
</div>
<div class="flex justify-center">
  <img src="./assets/baking-with-gemini.png" alt="Baking with Gemini" class="ppt-img-card !max-h-90" />
</div>
</div>

---
title: "SDK Gemini"
level: 2
---

# SDK Gemini

- Avant juillet 2024 : `generative-ai-android` (plus maintenu par Google mais par [Shreyas Patil](https://github.com/PatilShreyas/generative-ai-kmp) et porté sur KMP)
  - Classe `GenerativeModel`
    - méthode `generateContent(prompt: String)`
    - méthode `startChat() : Chat`
  - Classe `Chat`
    - méthode `sendMessage(message: String) : String`
- Depuis fin 2024 : [Google GenAI SDK](https://ai.google.dev/gemini-api/docs/quickstart#java) pour Java (+ Python, Go, JS)
  - Classe `Client` qui fournit un `Models` qui fournit `generateContent`
- Depuis 2025, pour Android, Google conseille [Firebase AI Logic](https://firebase.google.com/products/firebase-ai-logic)

---
title: "Clé d’API"
level: 3
---

# Clé d’API

- Pour Gemini comme d’autres fournisseurs de LLM on a besoin d’une clé d’API pour interroger le LLM
  - authentification
  - facturation
- Lien pour créer une clé d’API sur [Google AI Studio](https://aistudio.google.com/app/api-keys)
- Utilisation
  - sur desktop il faut créer une variable d’environnement appelée `GEMINI_API_KEY`
  - sur Android on utilise le ***Secrets Gradle Plugin***

---
title: "Installation du Secrets Gradle Plugin"
level: 3
---

# Installation du [Secrets Gradle Plugin](https://github.com/google/secrets-gradle-plugin/tree/main)

<div class="compact-code space-y-2">

1. dans le fichier `build.gradle` du projet

```kotlin {lines:false}
buildscript {
    dependencies {
        classpath("com.google.android.libraries.mapsplatform.secrets-gradle-plugin:secrets-gradle-plugin:2.0.1")
    }
}
```

1. dans le fichier `build.gradle` de l’app

```kotlin {lines:false}
plugins {
    id("com.google.android.libraries.mapsplatform.secrets-gradle-plugin")
}
```

1. dans `local.properties`

```properties {lines:false}
apiKey=YOUR_API_KEY
```

</div>

---
title: "generative-ai SDK"
level: 2
---

# [generative-ai SDK](https://github.com/DonatiLeo/kotlin-generativeai-sample)

<div class="grid grid-cols-12 gap-4 items-start compact-code">
<div class="col-span-5">

```kotlin
dependencies
    implementation("dev.shreyaspatil.generativeai:generativeai-google:0.9.0-1.1.0")
    //plus maintenu pat Google
    //implementation("com.google.ai.client.generativeai:generativeai:0.9.0")
}
```

</div>
<div class="col-span-7 mt-6">

```kotlin
import dev.shreyaspatil.ai.client.generativeai.GenerativeModel
import kotlinx.coroutines.runBlocking

fun main() : Unit = runBlocking {
    val apiKey = System.getenv("GEMINI_API_KEY")

    val monModele = GenerativeModel(
        modelName = "gemini-2.5-flash",
        apiKey = apiKey
    )

    val prompt = "raconte moi une histoire de fantômes"
    val response = monModele.generateContent(prompt)
    println(response.text)
}
```

</div>
</div>

---
title: "Android simple avec generative-ai"
level: 3
---

# [Android simple](https://github.com/UniCA-EMSI-CASA-IA2/kotlin-gemini) avec generative-ai

<div class="grid grid-cols-2 gap-3 items-start tiny-code">
<div class="mt-4">

```kotlin
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        val apiKey = BuildConfig.API_KEY
        val config = generationConfig { temperature = 0.7f }
        val model = GenerativeModel(
            modelName = "gemini-2.5-flash", generationConfig = config, apiKey = apiKey)
        val chat = model.startChat(
            history = listOf(
                content(role = "user") { text("Hello, I like Rock Music.") },
                content(role = "model") { text("Great to meet you. What would you like to know?") }
            )
        )
        setContent {
            MyGeminiTheme {
                QuestionResponse(chat = chat)
            }
        }
    }
}
```

</div>
<div>

```kotlin
@Composable
fun QuestionReponse(
    chat: com.google.ai.client.generativeai.Chat,
    modifier: Modifier = Modifier
) {
    val question = remember { mutableStateOf("") }
    val reponse = remember { mutableStateOf("") }
    var actionTriggered by remember { mutableStateOf(false) }

    Column(modifier = modifier) {
        TextField(
            value = question.value,
            onValueChange = { newValue ->
                question.value = newValue },
            label = { Text("Question") },
            keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done),
            keyboardActions = KeyboardActions(
                onDone = {
                    actionTriggered = true
                }
            )
        )
        Text(text = "Réponse")
        Text(text = reponse.value)
        LaunchedEffect(actionTriggered) {
            if (actionTriggered) {
                try {
                    val response = chat.sendMessage(question.value)
                    reponse.value = response.text ?: "Pas de réponse"
                    question.value = ""
                } catch (e: UnknownException) {
                    Log.e("GenerativeAI", "Error generating content: ${e.message}", e)
                    reponse.value = "Erreur"
                }
                actionTriggered = false
}}}}
```

</div>
</div>

---
title: "kotlin genai SDK"
level: 2
---

# [kotlin genai SDK](https://github.com/googleapis/kotlin-genai)

<div class="grid grid-cols-12 gap-5 items-center">
<div class="col-span-5">

- permet d’utiliser simplement les modèles Gemini
  - chat
  - multimodal
- va chercher une variable d’environnement appelée `GEMINI_API_KEY`
- compatible avec KMP

</div>
<div class="col-span-7 compact-code">

```kotlin
package unica.ds4h.miage.donati

import com.google.genai.Client

fun main() {
    val client = Client()

    val response = client.models.generateContent(
        "gemini-2.5-flash",
        "Explain bubble sort to me.",
        null
    )

    println(response.text())
}
```

</div>
</div>

---
title: "Firebase"
level: 2
---

# Firebase

<div class="flex items-center gap-4 mb-2">
  <img src="./assets/firebase-logo.png" alt="Firebase" class="h-11 object-contain rounded bg-white px-2 py-1" />
</div>

- Firebase est un outil d'aide au développement d'[applications web](https://fr.wikipedia.org/wiki/Application_web), [Android](https://fr.wikipedia.org/wiki/Android), [iOS](https://fr.wikipedia.org/wiki/IOS_(Apple)), et [Unity](https://fr.wikipedia.org/wiki/Unity_(moteur_de_jeu)). Il propose un [hébergement](https://fr.wikipedia.org/wiki/H%C3%A9bergeur_web) en [nuage](https://fr.wikipedia.org/wiki/Cloud_computing) et utilise [NoSQL](https://fr.wikipedia.org/wiki/NoSQL) pour héberger des bases de données. (Wikipedia)
- Racheté par Google en 2014
- [https://firebase.google.com/docs/vertex-ai](https://firebase.google.com/docs/vertex-ai) — [https://github.com/firebase/quickstart-android/tree/master/vertexai](https://github.com/firebase/quickstart-android/tree/master/vertexai)
- Avantage :
  - Firebase est un serveur intermédiaire entre le front (Android) et le back (le LLM sur le cloud)
  - Les clés d’API ne sont pas exposées dans le front

---
title: "Firebase AI Logic"
level: 3
---

# [Firebase AI Logic](https://firebase.google.com/products/firebase-ai-logic)

<div class="grid grid-cols-12 gap-5 items-start">
<div class="col-span-8">

- [exemple github](https://github.com/firebase/quickstart-android/tree/master/firebase-ai)
- [Premiers pas](https://firebase.google.com/docs/ai-logic/get-started?hl=fr&api=dev) avec Firebase AI Logic
- [Documentation](https://firebase.google.com/docs/reference/kotlin/com/google/firebase/ai/package-summary)

<div class="mt-3 flex justify-center">
  <img src="./assets/firebase-console.png" alt="Console Firebase" class="ppt-img-card !max-h-62" />
</div>

</div>
<div class="col-span-4 flex justify-center pt-2">
  <img src="./assets/firebase-ai-logic-logo.png" alt="Firebase AI Logic" class="h-44 object-contain rounded-lg" />
</div>
</div>

---
title: "Firebase AI Logic"
level: 3
---

# Firebase AI Logic

<div class="grid grid-cols-12 gap-5 items-center">
<div class="col-span-6">

- Principe
  - on crée un projet firebase sur la [console firebase](https://console.firebase.google.com/?hl=fr)
  - on active Firebase AI Logic pour le projet
  - on enregistre le package de notre application Android
  - on télécharge un fichier de configuration **google-services.json** que l’on ajoute au projet Android Studio
  - on ajoute le sdk firebase au gradle

</div>
<div class="col-span-6 flex justify-center">
  <img src="./assets/firebase-google-services.png" alt="google-services.json dans Android Studio" class="ppt-img-card !max-h-64" />
</div>
</div>

---
title: "Exemple avec firebase"
level: 3
---

# Exemple avec firebase

- pas de gestion de clé côté client
- les méthodes de la classe `Firebase` produisent un modèle utilisable

<div class="mt-3 compact-code">

```kotlin
// Initialize the Gemini Developer API backend service
// Create a `GenerativeModel` instance with a model that supports your use case
val model = Firebase.ai(backend = GenerativeBackend.googleAI())
    .generativeModel("gemini-2.5-flash")

// Provide a prompt that contains text
val prompt = "Write a story about a magic backpack."

// To generate text output, call generateContent with the text input
val response = model.generateContent(prompt)
print(response.text)
```

</div>

---
title: "Modèles accessibles via Firebase"
level: 3
---

# Modèles accessibles via Firebase

<div class="grid grid-cols-12 gap-6 items-center">
<div class="col-span-7">

- Modèles Gemini
- Modèles Imagen

<div class="mt-4">

- **Attention** : certaines demandes nécessitent de passer de la formule **Spark** (gratuite) à la formule **Blaze** (avec paiement à l’usage)

</div>

</div>
<div class="col-span-5 flex justify-center">
  <img src="./assets/firebase-spark-blaze.png" alt="Formules Firebase Spark et Blaze" class="ppt-img-card !max-h-92" />
</div>
</div>

---
title: "ViewModel de chat"
level: 3
---

# ViewModel de chat

<v-switch>
<template #0>
<div class="ppt-cols-wide-code items-start">
<div>

- Classe `ChatViewModel`
  - on utilise le modèle génératif (`Firebase.ai`) pour créer un chat avec `startChat()`
  - le SDK gère automatiquement l’historique de la conversation
  - l’historique du chat est exposé via un `StateFlow` qui distribue des `ChatMessage` à l’UI

</div>
<div class="code-xs">

```kotlin
data class ChatMessage(val text: String, val isUser: Boolean)

class ChatViewModel : ViewModel() {
    private val model = Firebase.ai(backend = GenerativeBackend.googleAI())
        .generativeModel(modelName = "gemini-2.5-flash")
    private val chat = model.startChat()

    private val _messages = MutableStateFlow<List<ChatMessage>>(emptyList())
    val messages: StateFlow<List<ChatMessage>> = _messages.asStateFlow()

    fun sendMessage(prompt: String) {
        _messages.update { it + ChatMessage(prompt, isUser = true) }
        viewModelScope.launch {
            val reply = chat.sendMessage(prompt).text ?: ""
            _messages.update { it + ChatMessage(reply, isUser = false) }
        }
    }
}
```

</div>
</div>
</template>
<template #1>
<div class="ppt-cols-equal items-start mt-1">
<div class="code-2xs">

```kotlin
data class ChatMessage(val text: String, val isUser: Boolean)

class ChatViewModel : ViewModel() {
    private val model = Firebase.ai(backend = GenerativeBackend.googleAI())
        .generativeModel(modelName = "gemini-2.5-flash")
    private val chat = model.startChat()

    private val _messages = MutableStateFlow<List<ChatMessage>>(emptyList())
    val messages: StateFlow<List<ChatMessage>> = _messages.asStateFlow()

    fun sendMessage(prompt: String) {
        _messages.update { it + ChatMessage(prompt, isUser = true) }
        viewModelScope.launch {
            val reply = chat.sendMessage(prompt).text ?: ""
            _messages.update { it + ChatMessage(reply, isUser = false) }
        }
    }
}
```

</div>
<div class="code-2xs">

```kotlin
@Composable
fun ChatScreen(vm: ChatViewModel = viewModel()) {
    val messages by vm.messages.collectAsState()
    var input by remember { mutableStateOf("") }

    Column(Modifier.fillMaxSize().padding(12.dp)) {
        LazyColumn(Modifier.weight(1f)) {
            items(messages) { msg ->
                val prefix = if (msg.isUser) "Vous" else "IA"
                Text("$prefix : ${msg.text}")
            }
        }
        Row {
            TextField(input, { input = it }, Modifier.weight(1f))
            Button(onClick = { vm.sendMessage(input); input = "" }) {
                Text("Envoyer")
            }
        }
    }
}
```

</div>
</div>
</template>
</v-switch>

---
title: "Agent Development Kit (ADK)"
level: 2
---

# [Agent Development Kit (ADK)](https://adk.dev/)

<div class="ppt-cols-wide-code items-start">
<div class="text-[0.93rem]">

- Framework open-source de Google (*code-first*) pour construire, orchestrer et déboguer des **agents IA** en Kotlin
- **ADK pour Kotlin / JVM** ([google/adk-kotlin](https://github.com/google/adk-kotlin)) :
  - Définition d’agents et d’outils (`@Tool` via KSP)
  - Orchestration multi-agents (séquentiel, parallèle, routeur) et gestion de sessions
- **ADK pour Android** ([developer.android.com/ai/adk](https://developer.android.com/ai/adk)) :
  - Exécution locale (*Gemini Nano* / *LiteRT-LM*) ou hybride (*Firebase AI Logic*)
  - Intégration Gradle/KSP et persistance de session (Room)
- **ADK Kotlin 2.0** ([https://adk.dev/2.0/adk-kotlin/](https://adk.dev/2.0/adk-kotlin/)) vient de sortir. 
  - Nouveaux outils pour définir des agents IA plus complexes et performants (basés sur des graphes, collaboratifs,...)
</div>
<div>
  <div class="flex justify-center mb-3">
    <img src="./assets/adk-logo.png" alt="Agent Development Kit (ADK)" class="h-24 w-auto object-contain rounded-lg" />
  </div>
<div class="code-xs">

```kotlin
@Tool(description = "Météo d'une ville")
fun getWeather(city: String): String =
    "22°C, ensoleillé à $city"

val agent = LlmAgent(
    name = "weather_assistant",
    model = "gemini-2.5-flash",
    instruction = "Réponds avec la météo.",
    tools = listOf(::getWeather)
)
```

</div>
</div>
</div>

---
title: "LLM via API REST"
level: 1
---

# Programmation Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 3 : Kotlin et IA</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '4.'">
    <h3>4. LLM via API REST</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "API OpenAI"
level: 2
---

# API OpenAI

- OpenAI avec ChatGPT a été le premier à fournir une API REST pour interroger les modèles génératifs
- Du coup le format de l’API OpenAI est devenu un standard pour les autres modèles présents sur le cloud
- Pour utiliser directement l’API OpenAI dans Kotlin :
  - [https://github.com/aallam/openai-kotlin](https://github.com/aallam/openai-kotlin)
- Mais il vaut mieux passer par HTTP
- Principe des trois rôles dans le chat :
  - `system`
  - `user`
  - `assistant`

---
title: "OpenAI API format"
level: 2
---

# OpenAI API format

<p class="!text-base !mb-2">Format JSON d’une requête HTTP POST pour une “chat completion”</p>

<div class="grid grid-cols-12 gap-5 items-start">
<div class="col-span-6 compact-code">

```json {lines:false}
{
  "model": "gpt-4",
  "messages": [
    {"role": "system",
     "content": "You are a helpful assistant."},
    {"role": "user",
     "content": "What is the capital of France?"}
  ],
  "temperature": 0.7,
  "max_tokens": 100,
  "top_p": 1.0,
  "frequency_penalty": 0.0,
  "presence_penalty": 0.0,
  "stream": false,
  "stop": null
}
```

</div>
<div class="col-span-6 text-sm space-y-2">

<p class="!text-lg font-medium"><span class="text-blue-600 dark:text-blue-400 font-semibold">model</span> et <span class="text-blue-600 dark:text-blue-400 font-semibold">messages</span> sont obligatoires</p>

- **temperature** *(optional, default: 1.0)*: Controls randomness (lower values make output more deterministic).
- **max_tokens** *(optional)*: Limits the response length.
- **top_p** *(optional, default: 1.0)*: Controls nucleus sampling (lower values limit randomness).
- **frequency_penalty** *(optional, default: 0.0)*: Penalizes repetitive words.
- **presence_penalty** *(optional, default: 0.0)*: Encourages new topics.
- **stream** *(optional, default: false)*: If true, responses are streamed.
- **stop** *(optional)*: Can specify a stopping sequence to cut off output.

</div>
</div>

---
title: "Format de réponse"
level: 3
---

# Format de réponse

<div class="grid grid-cols-12 gap-6 items-center">
<div class="col-span-7 compact-code">

```json {lines:false}
{
  "id": "chatcmpl-123",
  "object": "chat.completion",
  "created": 1677652288,
  "model": "gpt-4",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "The capital of France is Paris."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 15,
    "completion_tokens": 10,
    "total_tokens": 25
  }
}
```

</div>
<div class="col-span-5">
  <p class="!text-xl text-blue-600 dark:text-blue-400 leading-relaxed">
    Le rôle “assistant” dans la réponse permet d’ajouter le message de réponse dans les questions suivantes pour maintenir le contexte
  </p>
</div>
</div>

---
title: "Accès REST en kotlin"
level: 2
---

# Accès REST en kotlin

- Packages
  - **Ktor** pour gérer le client HTTP, la requête POST et le logging
  - **kotlinx.serialization** pour la lecture/écriture du JSON
- Classes
  - **LLMRequest** : représente une requête au modèle, utilise la classe `Message`
  - **LLMResponse** : représente la réponse, utilise `Choice` et `Message`
  - **Character** : représente la personne qui chatte
    - Son prompt `system`
    - Gère son contexte sous forme d’une liste de `Message`
  - **LLM** :
    - Encapsule l’URL de l’API, le modèle et la clé d’API
    - Encapsule le client HTTP
    - Encapsule le `Character` avec son contexte
    - Expose une méthode `chat` qui prend une question (`String`) et renvoie la réponse (`String`)

---
title: "Ktor-REST"
level: 2
---

# [Ktor-REST](https://github.com/UniCA-EMSI-CASA-IA2/kotlin-ktor-ia)

<v-switch>
<template #0>
<div class="compact-code max-w-xl mx-auto mt-4">

```kotlin {lines:false}
@Serializable
data class LLMRequest(
    val model: String,
    val messages: List<Message>,
    val temperature: Double = 1.0,
    val stream: Boolean,
    val top_p: Double = 1.0,
    val max_tokens: Int = 1000,
    val frequency_penalty: Double = 0.0,
    val presence_penalty: Double = 0.0,
    val stop: Boolean = false,
)
```

</div>
</template>
<template #1>
<div class="grid grid-cols-12 gap-4 items-start tiny-code">
<div class="col-span-5">

```kotlin {lines:false}
@Serializable
data class LLMRequest(
    val model: String,
    val messages: List<Message>,
    val temperature: Double = 1.0,
    val stream: Boolean,
    val top_p: Double = 1.0,
    val max_tokens: Int = 1000,
    val frequency_penalty: Double = 0.0,
    val presence_penalty: Double = 0.0,
    val stop: Boolean = false,
)
```

</div>
<div class="col-span-7">

```kotlin {lines:false}
@Serializable
data class Message(
    val role: String,
    val content: String
)

/**
 * On se focalise uniquement sur le champ choices du JSON retourné
 * The generated message is under "choices"[0]["message"]["content"]
 */
@Serializable
data class LLMResponse(
    val choices: List<Choice>,
)

@Serializable
data class Choice(
    val message: Message
)
```

</div>
</div>
</template>
<template #2>
<div class="grid grid-cols-12 gap-4 items-start tiny-code">
<div class="col-span-6">

```kotlin {lines:false}
@Serializable
data class Message(val role: String, val content: String)

@Serializable
data class LLMResponse(val choices: List<Choice>)

@Serializable
data class Choice(val message: Message)
```

</div>
<div class="col-span-6">

```kotlin {lines:false}
class Character(val name: String) {
    val messages = mutableListOf<Message>()

    fun setSystem(fileName : String) {
        val text = File(fileName)
            .useLines { it.joinToString("\n") }
        messages.add(Message("system", text))
    }

    fun addQuestion(text: String) {
        messages.add(Message("user", text))
        head()
    }

    fun addAnswer(text: String) {
        messages.add(Message("assistant", text))
        head()
    }

    fun addContext(text: String) {
        messages.add(Message("system", text))
        head()
    }

    fun head() {
        if (messages.size > 40) messages.removeAt(2)
    }

    override fun toString(): String = name
}
```

</div>
</div>
</template>
<template #3>
<div class="compact-code max-w-2xl mx-auto">

```kotlin {lines:false}
class LLM(
    val serverURL: String,
    val model : String,
    private val apiKey: String,
) {
    var temperature: Double = 1.0
    var top_p: Double = 1.0
    var max_tokens: Int = 10000
    var frequency_penalty: Double = 0.0
    var presence_penalty: Double = 0.0
    var stream: Boolean = false
    var stop: Boolean = false

    private val client = HttpClient(CIO) {
        engine { requestTimeout = 60_000L }
        install(HttpTimeout) {
            requestTimeoutMillis = 60_000
            connectTimeoutMillis = 30_000
            socketTimeoutMillis = 30_000
        }
        install(ContentNegotiation) { json(Json { ignoreUnknownKeys = true }) }
        install(Logging) {
            logger = FileLogger("src/main/resources/logs.txt")
            level = LogLevel.NONE
        }
    }
```

</div>
</template>
<template #4>
<div class="grid grid-cols-2 gap-3 items-start tiny-code">
<div>

```kotlin {lines:false}
class LLM(
    val serverURL: String,
    val model : String,
    private val apiKey: String,
) {
    var temperature: Double = 1.0
    var top_p: Double = 1.0
    var max_tokens: Int = 10000
    var frequency_penalty: Double = 0.0
    var presence_penalty: Double = 0.0
    var stream: Boolean = false
    var stop: Boolean = false

    private val client = HttpClient(CIO) {
        engine { requestTimeout = 60_000L }
        install(HttpTimeout) {
            requestTimeoutMillis = 60_000
            connectTimeoutMillis = 30_000
            socketTimeoutMillis = 30_000
        }
        install(ContentNegotiation) {
            json(Json { ignoreUnknownKeys = true })
        }
        install(Logging) {
            logger = FileLogger("src/main/resources/logs.txt")
            level = LogLevel.NONE
        }
    }
```

</div>
<div>

```kotlin {lines:false}
    suspend fun chat(character : Character) : String {
        val requestBody = LLMRequest(
            model = model,
            messages = character.messages,
            temperature = temperature,
            stream = stream,
            top_p = top_p,
            max_tokens = max_tokens,
            frequency_penalty = frequency_penalty,
            presence_penalty = presence_penalty,
            stop = stop
        )
        val responseString : String = client.post(serverURL) {
            headers {
                append("Authorization", "Bearer $apiKey")
                append("Content-Type", "application/json")
            }
            setBody(requestBody)
        }.body()

        val json = Json { ignoreUnknownKeys = true }
        return try {
            json.decodeFromString<LLMResponse>(responseString)
                .choices.firstOrNull()?.message?.content ?: "Aucune réponse"
        } catch (_: SerializationException) {
            json.decodeFromString<Choice>(responseString).message.content
        }
    }
}
```

</div>
</div>
</template>
</v-switch>

---
title: "MCP"
level: 1
---

# Programmation Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 3 : Kotlin et IA</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '5.'">
    <h3>5. MCP</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Model Context Protocol"
level: 2
---

# [Model Context Protocol](https://modelcontextprotocol.io/about)

<div class="grid grid-cols-12 gap-5 items-start">
<div class="col-span-9 text-base">

- Le **Model Context Protocol (MCP)** est un protocole standardisé permettant à un modèle (LLM) de **dialoguer avec des outils externes**, des bases de données, des API, ou des environnements d’exécution, *sans que chaque outil soit spécifiquement intégré au modèle*.
- Permet une interopérabilité entre
  - les LLM
  - les serveurs MCP qui ont 3 types de capacité
    - **tools** : offrir des outils
    - **ressources** : donner accès à des données (BD, Internet ou filesystem)
    - **prompts** : fournir des prompts prêts à l’emploi
- Introduit par Anthropic en novembre 2024 dans Claude
  - adopté par OpenAI en mars 2025
  - par Google Deepmind en avril 2025

</div>
<div class="col-span-3 flex justify-center pt-2">
  <img src="./assets/mcp-logo.png" alt="MCP Logo" class="h-28 object-contain rounded-lg bg-white p-2" />
</div>
</div>

---
title: "Architecture générale"
level: 2
---

# Architecture générale

<div class="grid grid-cols-12 gap-5 items-center">
<div class="col-span-6 text-base">

- **Client MCP**
  - construit autour d’un LLM
  - sait :
    - envoyer des requêtes
    - interpréter la description des capacités des LLM
    - invoquer les services du MCP (typiquement utiliser les tools)
- **Serveur MCP**
  - programme externe (local ou remote)
  - implémente le protocole MCP
  - publie ses capacités

</div>
<div class="col-span-6 flex flex-col items-center">
  <img src="./assets/mcp-architecture.png" alt="Architecture MCP" class="ppt-img-card !max-h-68" />
  <span class="text-xs opacity-70 mt-1">d’après <a href="https://medium.com/@nirdiamant21/model-context-protocol-mcp-explained-6dcdc8dc3d44">MCP Explained de Nirdiamant</a></span>
</div>
</div>

---
title: "Annuaire des serveurs MCP"
level: 2
---

# Annuaire des [serveurs MCP](https://github.com/modelcontextprotocol/servers?tab=readme-ov-file#%EF%B8%8F-official-integrations)

- Le site [*MCP Directory*](http://mcpserverdirectory.org) est un annuaire qui recense des serveurs MCP : base de données, Google Drive, Puppeteer, Slack, Git, etc.
- [GitHub](https://docs.github.com/fr/copilot/how-tos/context/model-context-protocol/using-the-github-mcp-server) a son propre serveur MCP officiel

<div class="mt-3 flex justify-center">
  <img src="./assets/mcp-directory.png" alt="MCP Directory" class="ppt-img-card !max-h-64" />
</div>

---
title: "Exemples de serveurs MCP"
level: 3
---

# Exemples de serveurs MCP

<div class="grid grid-cols-2 gap-6 text-xs leading-snug">
<div class="space-y-2">
<div>

- **mcp-youtube** – Recherche vidéos + metadata + transcripts
- **mcp-wikipedia** – Contenu encyclopédique
- **mcp-weather** – API météo (OpenWeather, MeteoFrance…)
- **mcp-maps** – API géolocalisation / routes
- **mcp-spotify** – Playlists, tracks, albums
- **mcp-openlibrary** – Infos livres, ISBN, auteurs
- **mcp-newsapi** – Actualités, presse
- **mcp-reddit** – Subreddits, posts, threads
- **mcp-tmdb** – Films / séries (TheMovieDB)

</div>
<div>

- **mcp-server-git** – Opérations Git (commit, diff, branch…)
- **mcp-github** – Repo GitHub, issues, pull requests
- **mcp-jenkins** – Pipelines Jenkins
- **mcp-github-actions** – Workflows GitHub Actions
- **mcp-npm** – Analyse packages NPM
- **mcp-docker** – Build / inspect d’images Docker
- **mcp-openapi** – Appel d’API via spec OpenAPI
- **mcp-code-runner** – Exécution sécurisée de code

</div>
</div>
<div class="space-y-2">
<div>

- **mcp-server-filesystem** – Accès fichiers/dossiers locaux
- **mcp-server-shell** – Commandes shell sécurisées
- **mcp-server-editor** – Édition de fichiers et patches
- **mcp-server-pathinfo** – Infos sur structure et métadonnées de fichiers

</div>
<div>

- **mcp-postgres** – PostgreSQL (requêtes, schéma)
- **mcp-mysql** – MySQL/MariaDB
- **mcp-sqlite** – SQLite local
- **mcp-oracle-sql** – Oracle Database
- **mcp-snowflake** – Snowflake Data Cloud
- **mcp-mongodb** – MongoDB (NoSQL)
- **mcp-redis** – Redis (clé/valeur)
- **mcp-elasticsearch** – Elastic / OpenSearch
- **mcp-supabase** – PostgreSQL + API Supabase

</div>
</div>
</div>

---
title: "Quels clients MCP ?"
level: 2
---

# Quels [clients MCP](https://modelcontextprotocol.io/clients) ?

Les outils IA qui font office de client MCP sont :

<div class="grid grid-cols-2 gap-8 mt-2">
<div>

- **des IDE**
  - [VS Code avec copilot](https://code.visualstudio.com/docs/copilot/customization/mcp-servers)
  - [IntelliJ avec Junie](https://www.jetbrains.com/help/junie/model-context-protocol-mcp.html)
  - Android Studio
  - [Cursor](https://cursor.com/fr/docs/context/mcp)
  - [Zed](https://zed.dev/docs/ai/mcp)
  - [Windsurf](https://windsurf.com/university/tutorials/configuring-first-mcp-server)

</div>
<div>

- **des apps de chat**
  - [Claude Desktop](https://modelcontextprotocol.io/docs/develop/connect-local-servers)
  - [ChatGPT desktop](https://community.openai.com/t/mcp-server-tools-now-in-chatgpt-developer-mode/1357233)
  - [LeChat de Mistral AI](https://mistral.ai/news/le-chat-mcp-connectors-memories)
  - [LM Studio](https://lmstudio.ai/docs/app/mcp)
  - [Gemini CLI](https://medium.com/google-cloud/gemini-cli-tutorial-series-part-5-github-mcp-server-b557ae449e6e)

</div>
</div>

---
title: "Ajouter un serveur MCP"
level: 3
---

# Ajouter un serveur MCP

- Dépend du client MCP utilisé
- En général il y a un fichier appelé <span class="text-emerald-600 dark:text-emerald-400 font-semibold">`mcp.json`</span> qui décrit les serveurs MCP disponibles
  - mais le format varie d’un client MCP à un autre
- Champs typiques
  - **mcpServers** : objet qui liste les serveurs MCP
    - **clé** : nom du serveur (identifiant arbitraire)
    - **command** : le binaire à lancer (pour transport stdio)
    - **args** : arguments de la commande
    - **env** : variables d’environnement à passer
    - **disabled** : booléen pour activer ou désactiver le serveur dans cette configuration

---
title: "Ecrire un serveur MCP en kotlin"
level: 2
---

# Ecrire un serveur MCP en kotlin

- [MCP Kotlin SDK](https://modelcontextprotocol.github.io/kotlin-sdk/) est une librairie kotlin multiplateforme qui permet d’écrire
  - des clients MCP
  - des serveurs MCP
- Trois modules
  - `kotlin-sdk-core`
    - implémente le protocole à l’aide de coroutines
  - `kotlin-sdk-client`
    - permet de se connecter au serveur et d’appeler ses outils
  - `kotlin-sdk-server`
    - permet de créer le serveur MCP et d’y ajouter des outils (utilise Ktor)
- [Voir sur github](https://github.com/modelcontextprotocol/kotlin-sdk)

---
title: "Agents IA avec KOOG"
level: 1
---

# Programmation Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 3 : Kotlin et IA</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '6.'">
    <h3>6. Agents IA avec KOOG</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Koog"
level: 2
---

# Koog

<div class="flex justify-center mb-3">
  <img src="./assets/koog-banner.png" alt="Koog JetBrains" class="ppt-img-card !max-h-32" />
</div>

- Koog est un framework open-source développé par JetBrains pour construire des agents IA
  - développé principalement pour les développeurs JVM et Kotlin
  - Permet de créer des agents qui utilisent des outils (*tools*) et gèrent un workflow complexe qui utilise une variété de LLM et interagit avec les utilisateurs.
  - version 1.0.0 en mai 2026 -> 1.3.0
  - Koog sur [github](https://github.com/JetBrains/koog)
  - Documentation Koog officielle : [https://docs.koog.ai/](https://docs.koog.ai/)

---
title: "Caractéristiques de Koog"
level: 3
---

# Caractéristiques de Koog

- Permet de changer de fournisseur en temps réel
- Utilise des techniques de compression pour garder un historique des échanges précédents et du contexte
- Intégration par l’agent des outils [fournis par des MCP](https://docs.koog.ai/model-context-protocol/)
- Sauvegarde et recovery des connaissances (**Knowledge**) issues des conversations passées
- Propose une API de **streaming** puissante
- Permet de définir le **workflow** sous la forme d’un graphe
- Permet d’ajouter des outils (**Tools**) spécifiques
- Accessible avec Kotlin **Multiplatform**
- Intégration avec [Ktor](https://docs.koog.ai/ktor-plugin/) et [Spring Boot](https://docs.koog.ai/spring-boot/)

---
title: "Fournisseurs de LLM accessibles"
level: 3
---

# Fournisseurs de LLM accessibles

**Koog** permet d’accéder aux LLM fournis par les plateformes suivantes :

- Google
- OpenAI
- Anthropic
- DeepSeek
- OpenRouter
- Ollama : permet d’interagir avec des LLM locaux
- Bedrock

---
title: "Glossaire autour des Agents"
level: 3
---

# Glossaire autour des **Agents**

- **Agent** : une entité AI capable d’utiliser des outils (tools), de gérer des workflows complexes et de communiquer avec les utilisateurs
- **LLM** : le modèle de langage qui donne ces capacités à l’agent
- **Message** : unité de communication dans le système agentique, fait de données issues de l’utilisateur, de l’assistant ou du système
- **Prompt** : historique des communications, composé de messages, fourni au LLM
- **System Prompt** : instructions données à l’agent pour guider son comportement, définir son rôle et qui fournit des informations nécessaires à ses tâches.
- **Contexte** : environnement fourni à un LLM composé de l’historique des conversations et de la liste des outils disponibles
- **Session LLM**

---
title: "Architecture d’un agent Koog"
level: 2
---

# Architecture d’un agent Koog

- **prompt executor** : gère et exécute les prompts, permet à l’agent d’interagir avec le LLM pour le raisonnement et la prise de décision
- **strategy** : définit le workflow de l’agent. Un graphe orienté, une fonction ou un planner
- **tools** : l’agent utilise des outils pour interagir avec des sources externes ou d’autres services (via des MCP)
- **features** : permettent d’augmenter les capacités de l’agent

---
title: "Typologies d’agents Koog"
level: 3
---

# Typologies d’agents Koog

- **Basic** : pour des tâches qui ne demandent pas une logique spéciale. La stratégie est prédéfinie
- **Graph-based** : contrôle total des étapes du workflow de l’agent, plusieurs LLM peuvent intervenir, avec validation, boucles…
- **Functional** : la logique de l’agent est implémentée comme une fonction qui utilise un input, interagit avec le LLM, appelle des outils puis produit un output
- **Planner** : agents qui de façon autonome exécutent une suite de tâches de façon itérative jusqu’à obtenir un certain résultat

---
title: "agent Koog basic"
level: 3
---

# agent Koog basic

<div class="compact-code max-w-3xl mx-auto mt-2">

```kotlin {lines:false}
fun main() = runBlocking {
    // Get the Gemini API key from the GOOGLE_API_KEY environment variable
    val apiKey = System.getenv("GOOGLE_API_KEY")
        ?: error("The API key is not set.")

    // Create an agent
    val agent = AIAgent(
        promptExecutor = MultiLLMPromptExecutor(GoogleLLMClient(apiKey)),
        llmModel = GoogleModels.Gemini2_5Pro
    )

    // Run the agent
    val result = agent.run("Hello! How can you help me?")
    println(result)
}
```

</div>

---
title: "Tools"
level: 2
---

# Tools

- Un tool pour un agent Koog est une fonction Kotlin annotée
  - avec `@Tool`
  - avec `@LLMDescription` pour informer le LLM de ce que cette fonction peut faire
- On ajoute le Tool à un `ToolRegistry` que l’on passe à l’agent lors de sa création

<div class="compact-code max-w-2xl ml-auto mt-2">

```kotlin {lines:false}
@LLMDescription("Tools for performing math operations")
class MathTools : ToolSet {
    @Tool
    @LLMDescription("Multiplies two numbers and returns the result")
    fun multiply(a: Int, b: Int): Int {
        // This is not necessary, but it helps to see the tool call in the console
        println("Multiplying $a and $b...")
        return a * b
    }
}

val toolRegistry = ToolRegistry {
    tool(MathTools()::multiply)
}
```

</div>

---
title: "Itérations"
level: 3
---

# Itérations

- Pour empêcher l’agent d’entrer dans des boucles infinies, on doit limiter son nombre d’itérations.
- Cette limite doit être adaptée au type de tâches et de tools que l’agent doit exécuter
  - `10` par exemple est une bonne limite pour un agent simple

---
title: "Test et debug de l’agent"
level: 3
---

# Test et debug de l’agent

- En utilisant la propriété **handleEvents** de l’agent, on peut définir du code qui est appelé pour logger les actions de l’agent (par exemple pour être informés de quel est le tool qui est appelé)

<div class="compact-code max-w-3xl mx-auto mt-4">

```kotlin {lines:false}
val agent = AIAgent(
    ... //Définition de l'agent
){
    handleEvents {
        // Handle tool calls
        onToolCallStarting { eventContext ->
            println("Tool called: ${eventContext.toolName} with args ${eventContext.toolArgs}")
        }
    }
}
```

</div>

---
title: "Graph based Agents"
level: 2
---

# Graph based Agents

<div class="grid grid-cols-12 gap-6 items-center">
<div class="col-span-7 flex justify-center">
  <img src="./assets/koog-graph-agent.png" alt="Koog Graph Based Agents" class="ppt-img-card !max-h-92" />
</div>
<div class="col-span-5">

- On décrit via un graphe la stratégie mise en place par les agents

</div>
</div>

---
title: "Prompt"
level: 2
---

# Prompt

- Koog offre une data class **Prompt** qui encapsule les interactions de l’agent avec le LLM
- Attributs :
  - `id` : un identifiant unique du prompt
  - `messages` : une liste de messages qui représentent la conversation avec le LLM
  - `params` : les paramètres (optionnels) de configuration du LLM, comme la température ou le choix d’outils
- Le Kotlin DSL permet d’associer à chaque message un rôle (`system`, `user`, `assistant`, etc.)
- On peut intégrer l’appel de tools parmi les messages du prompt
- On peut ajouter aussi du contenu **multimodal** aux messages `user`

---
title: "Prompt Koog — Exemple"
level: 3
---

<div class="compact-code max-w-3xl mx-auto pt-2">

```kotlin {lines:false}
val prompt = prompt("calculator_example") {
    system("You are a helpful assistant with access to tools.")
    user("What is 5 + 3?")
    // Tool call
    toolCall(
        id = "calculator_tool_id",
        tool = "calculator",
        args = """{"operation": "add", "a": 5, "b": 3}"""
    )
    // Tool result
    toolResult(
        id = "calculator_tool_id",
        tool = "calculator",
        output = "8"
    )

    // LLM response based on tool result
    assistant("The result of 5 + 3 is 8.")
    user("What is 4 + 5?")
}
```

</div>

---
title: "Feature"
level: 2
---

# Feature

- Event Handling
- Tracing
- [Chat Memory](https://docs.koog.ai/features/chat-memory/chat-agent-with-memory/)
- Long-term Memory
- Agent persistence
- Open Telemetry

---
title: "Chat History"
level: 3
---

# Chat History

<v-switch>
<template #0>
<div class="flex justify-center mt-2">
  <img src="./assets/koog-chat-memory-flow.png" alt="Koog Chat Memory Flow" class="ppt-img-card !max-h-92" />
</div>
</template>
<template #1>
<div class="grid grid-cols-12 gap-4 items-center">
<div class="col-span-5 flex justify-center">
  <img src="./assets/koog-chat-memory-flow.png" alt="Koog Chat Memory Flow" class="ppt-img-card !max-h-86" />
</div>
<div class="col-span-7 tiny-code">

```kotlin {lines:false}
suspend fun main() {
    val sessionId = "my-conversation"

    simpleOpenAIExecutor(System.getenv("OPENAI_API_KEY")).use { executor ->
        val agent = AIAgent(
            promptExecutor = executor,
            llmModel = OpenAIModels.Chat.GPT5_2,
            systemPrompt = "You are a helpful assistant."
        ) {
            install(ChatMemory) {
                windowSize(20) // keep only the last 20 messages
            }
        }

        while (true) {
            print("You: ")
            val input = readln().trim()
            if (input == "/bye") break
            if (input.isEmpty()) continue

            val reply = agent.run(input, sessionId)
            println("Assistant: $reply\n")
        }
    }
}
```

</div>
</div>
</template>
</v-switch>

---
title: "Model Context Protocol"
level: 2
---

# [Model Context Protocol](https://docs.koog.ai/model-context-protocol/)

- On peut utiliser un serveur MCP comme une source d’outils que l’agent Koog peut utiliser
  - Le MCP SDK transforme le tool MCP en un tool Koog
  - On enregistre le tool MCP dans le `ToolRegistry` que l’on passe à l’agent

<div class="compact-code max-w-2xl mx-auto mt-5">

```kotlin {lines:false}
// Create a tool registry from an existing MCP client
val toolRegistry = McpToolRegistryProvider.fromClient(
    mcpClient = existingMcpClient,
    serverInfo = McpServerInfo(url = "http://localhost:8931")
)
```

</div>

---
title: "A2A dans Koog"
level: 3
---

# [A2A dans Koog](https://docs.koog.ai/a2a/)

- [A2A](https://a2a-protocol.org/latest/) (Agent to Agent) est un protocole de communication standardisé qui permet l’interaction entre deux agents IA
  - **serveurs A2A :** un agent IA qui expose un endpoint qui utilise ce protocole
  - **clients A2A :** application client qui initialise une communication avec le serveur A2A
- L’intégration A2A de Koog est un ensemble de classes qui simplifient l’intégration de ce protocole au sein des agents Koog
  - toujours en beta

---
title: "ACP dans Koog"
level: 3
---

# [ACP dans Koog](https://docs.koog.ai/agent-client-protocol/)

- Le protocole [ACP](https://agentclientprotocol.com/get-started/introduction) (Agent-Client Protocol) permet à des applications client de communiquer avec des agents IA à travers d’une interface bidirectionnelle.
- Typiquement utilisé dans les IDE
- Koog utilise pour cela le ACP Kotlin SDK :
  - activer ACP pour l’agent Koog
  - implémenter les interfaces `AgentSupport` et `AgentSession`
    - redéfinition de la méthode `prompt()` qui renvoie un `Flow` de `Event`

---
title: "A2UI"
level: 3
---

# [A2UI](https://developer.android.com/develop/ui/compose/agentic)

- Jetpack Compose propose un *renderer* appelé [A2UI](https://a2ui.org/) qui permet aux agents de générer des interfaces utilisateurs interactives à base de fonctions composables sans exécuter de code.
  - c’est l’agent qui va créer l’UI en fonction par exemple du contenu d’une réponse d’un chat
- [Vidéo de démo](https://developer.android.com/static/images/develop/ui/compose/agentic/compose-agentic-flow.mp4)
- On peut tester le protocole avec le site [A2UI Composer](https://a2ui-project.github.io/composer/)

---
title: "AppFunctions"
level: 3
---

# [AppFunctions](https://developer.android.com/ai/appfunctions)

- Simplifier l’intégration de MCP dans Android, les `AppFunctions` sont une API Jetpack qui transforme les apps en MCP serveurs locaux.
  - Pour les utiliser ensuite par les LLM embarqués comme Gemma
  - Il faut ajouter la permission `EXECUTE_APP_FUNCTIONS`
  - Il y a un [skill spécifique](https://github.com/android/skills/tree/main/device-ai/appfunctions) pour les `AppFunctions`
- Quoi ?
  - fonction suspendable avec décorateur `@AppFunction`
  - avec commentaires KDoc qui expliquent ce que fait la fonction
- Exemple [ici](https://github.com/android/appfunctions)

---
title: "Edge AI"
level: 1
---

# Programmation Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 3 : Kotlin et IA</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '7.'">
    <h3>7. Edge AI</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "Edge AI"
level: 2
---

# Edge AI

- EDGE AI désigne l’exécution d’algorithmes d’intelligence artificielle directement **sur les appareils ou capteurs situés au “bord” du réseau** (*edge devices*), plutôt que dans des serveurs distants ou dans le cloud.
- Donc les modèles entraînés embarqués sur le smartphone rentrent dans cette catégorie
- [https://ai.google.dev/edge](https://ai.google.dev/edge?hl=fr)

---
title: "Gemini Nano"
level: 2
---

# Gemini Nano

- Gemini Nano peut être embarqué sur les téléphones Android compatibles :
  - [Google Pixel 8 Pro](https://blog.google/products/pixel/pixel-feature-drop-december-2023/) ou plus
  - Gamme Samsung S24.
- On utilise le SDK Google AI Edge pour Android pour
  - Tester si l’appareil est pris en charge
  - Accéder au modèle Gemini Nano
  - Régler les paramètres de sécurité
  - Exécuter les requêtes
- Gemini Nano tourne grâce au service AICore de Android

---
title: "Avantage du modèle embarqué"
level: 3
---

# Avantage du modèle embarqué

- Avantages :
  - Les données sensibles sont traitées localement et pas dans le cloud
  - Fonctionnement sans connexion internet
  - Réduction des coûts par rapport aux appels d’une API payante
  - Réduction de la latence
- Inconvénient : ce modèle plus petit est du coup moins performant et plus source d’erreurs dans les réponses
- [https://github.com/android/ai-samples](https://github.com/android/ai-samples) pour un exemple d’utilisation

---
title: "Android AICore"
level: 2
---

# Android AICore

<div class="grid grid-cols-2 gap-6 items-start">
<div>

- Introduit dans Android 14
- Les modèles sont déjà installés

<div class="mt-3 flex justify-center">
  <img src="./assets/aicore-stack.png" alt="Android AICore Stack" class="ppt-img-card !max-h-56 bg-white p-1" />
</div>

</div>
<div class="flex justify-center pt-2">
  <img src="./assets/aicore-internals.png" alt="Android AICore Internals" class="ppt-img-card !max-h-64 bg-white p-1" />
</div>
</div>

<div class="mt-3 text-center text-sm">
  <a href="https://play.google.com/store/apps/details?id=com.google.android.aicore">https://play.google.com/store/apps/details?id=com.google.android.aicore</a>
</div>

---
title: "Modèles embarqués"
level: 3
---

# Modèles embarqués

- Pour utiliser un LLM embarqué sur le smartphone on a besoin :
  - d’une librairie pour traiter les LLM
    - **GGML** : GPT-Generated Model Language : librairie de tenseur pour le ML
    - **GGUF** : GPT-Generated Unified Format
    - **TensorFlow Lite** qui s’appelle maintenant **LiteRT**
    - **PyTorch mobile**
  - d’un modèle compatible avec le mobile
    - si c’est un modèle TensorFlow le convertir en modèle `.tflite`
    - utiliser la quantisation pour réduire la taille
  - Modèles disponibles sur
    - [HuggingFace](https://huggingface.co/)
    - [Kaggle](https://www.kaggle.com/models?framework=tfLite)

---
title: "Kaggle LiteRT Models"
level: 3
---

<div class="flex justify-center items-center h-full pt-2">
  <img src="./assets/kaggle-litert-models.png" alt="Kaggle LiteRT Models" class="ppt-img-card !max-h-108" />
</div>

---
title: "LiteRT"
level: 2
---

# LiteRT

- [https://ai.google.dev/edge/litert?hl=fr](https://ai.google.dev/edge/litert?hl=fr)
- [LiteRT, anciennement TensorFlow Lite](https://developers.googleblog.com/en/tensorflow-lite-is-now-litert/), est l'environnement d'exécution hautes performances de Google pour l'IA sur l'appareil.
- Vous pouvez trouver des modèles LiteRT prêts à l'emploi pour un large éventail de tâches de ML et d'IA, ou convertir et exécuter des modèles TensorFlow, PyTorch et JAX pour le format TFLite à l'aide des outils de conversion et d'optimisation AI Edge.
- [LiteRT pour Android](https://developers.google.com/edge/litert/android)

<div class="mt-2 flex justify-end pr-8">
  <img src="./assets/litert-logo.png" alt="LiteRT Logo" class="h-24 object-contain rounded-lg bg-white px-3 py-1" />
</div>

---
title: "Exemple LiteRT"
level: 3
---

# Exemple LiteRT

<div class="compact-code max-w-2xl mt-2">

```kotlin {lines:false}
// Load model and initialize runtime
val compiledModel = CompiledModel.create(
    "/path/to/mymodel.tflite",
    CompiledModel.Options(Accelerator.CPU))

// Preallocate input/output buffers
val inputBuffers = compiledModel.createInputBuffers()
val outputBuffers = compiledModel.createOutputBuffers()

// Fill the input buffer
inputBuffers.get(0).writeFloat(input0)
inputBuffers.get(1).writeFloat(input1)

// Invoke
compiledModel.run(inputBuffers, outputBuffers)

// Read the output
val output = outputBuffers.get(0).readFloat()
```

</div>

---
title: "LiteRT-LM"
level: 3
---

# [LiteRT-LM](https://developers.google.com/edge/litert-lm)

<div class="ppt-cols-wide-code items-start">
<div>

- [LiteRT-LM](https://developers.google.com/edge/litert-lm) est une couche d’orchestration au-dessus de LiteRT qui gère les spécificités des LLM : *prompt caching*, historique de conversation, streaming
- [LireRT-LM pour Android](https://developers.google.com/edge/litert-lm/android) pour le code sépcifique à Android en Kotlin :
  - utilise les coroutines
- [LiteRT-LM CLI](https://developers.google.com/edge/litert-lm)
  - pour lancer des modèles `.litertlm` sur Linux, macOS, Android, et Raspberry Pi
- [Exemples LiteRT sur Github](https://github.com/google-ai-edge/litert-samples)

</div>
<div class="code-xs">

```kotlin
import com.google.ai.edge.litertlm.*

suspend fun main() {
  Engine.setNativeMinLogSeverity(LogSeverity.ERROR) // Hide log for TUI app

  val engineConfig = EngineConfig(modelPath = "/path/to/model.litertlm")
  Engine(engineConfig).use { engine ->
    engine.initialize()

    engine.createConversation().use { conversation ->
      while (true) {
        print("\n>>> ")
        conversation.sendMessageAsync(readln()).collect { print(it) }
      }
    }
  }
}

```

</div>
</div>

---
title: "Bibliothèque ModelMaker"
level: 3
---

# Bibliothèque [ModelMaker](https://developers.google.com/edge/litert/libraries/modify)

<div class="ppt-cols-wide-code items-start">
<div>

- Bibliothèque Python qui simplifie le processus d’entraînement du réseau de neurones avec des datasets déjà prêts
- Liste de Model Tasks
  - image classification
  - object detection
  - text classification
  - BERT Question Answer
  - Audio Classification
  - Recommendation
  - Searcher

</div>
<div class="code-xs">

```python [Python code]
from tflite_model_maker import image_classifier
from tflite_model_maker.image_classifier import DataLoader

# Load input data specific to an on-device ML app.
data = DataLoader.from_folder('flower_photos/')
train_data, test_data = data.split(0.9)

# Customize the TensorFlow model.
model = image_classifier.create(train_data)

# Evaluate the model.
loss, accuracy = model.evaluate(test_data)

# Export to Tensorflow Lite model and label file in `export_dir`.
model.export(export_dir='/tmp/')
```

</div>
</div>

---
title: "Android Studio Model Binding"
level: 3
---

# Android Studio Model Binding

<v-switch>
<template #0>
<div class="text-base space-y-2 items-start">

- Pour importer un modèle LiteRT :
  - Effectuez un clic droit sur le module pour lequel vous souhaitez utiliser le modèle LiteRT ou cliquez sur **Fichier > Nouveau > Autre > modèle LiteRT**.
  - Sélectionnez l'emplacement de votre fichier LiteRT. Notez que l'outil configure la dépendance du module avec une liaison de modèle de ML et ajoute toutes les dépendances requises au fichier `build.gradle` du module Android.
  - Cliquez sur `Finish` pour lancer le processus d'importation. Une fois l'importation terminée, affiche un écran décrivant le modèle, y compris ses entrées et sorties Tensors.
  - Pour commencer à utiliser le modèle, sélectionnez Kotlin ou Java, puis copiez et collez le code de la section **Exemple de code**.

</div>
</template>
<template #1>
<div class="grid grid-cols-12 gap-4 items-center">
<div class="col-span-5 text-sm">

1. Clic droit sur le module ou **Fichier > Nouveau > Autre > modèle LiteRT**.

</div>
<div class="col-span-7 flex justify-center">
  <img src="./assets/as-model-binding-1.png" alt="New LiteRT Model" class="ppt-img-card !max-h-82" />
</div>
</div>
</template>
<template #2>
<div class="flex justify-center">
  <img src="./assets/as-model-binding-2.png" alt="Import TensorFlow Lite model dialog" class="ppt-img-card !max-h-94" />
</div>
</template>
<template #3>
<div class="flex justify-center">
  <img src="./assets/as-model-binding-3.png" alt="Android Studio Model Viewer" class="ppt-img-card !max-h-94" />
</div>
</template>
<template #4>
<div class="grid grid-cols-12 gap-5 items-center">
<div class="col-span-5 text-sm">

1. Sélectionnez **Kotlin** ou Java, puis copiez et collez le code de la section **Exemple de code** :

</div>
<div class="col-span-7 compact-code">

```kotlin [Sample Code (Kotlin)] {lines:false}
val model = MobilenetV110224Quant.newInstance(context)

// Creates inputs for reference.
val image = TensorImage.fromBitmap(bitmap)

// Runs model inference and gets result.
val outputs = model.process(image)
val probability = outputs.probabilityAsCategoryList

// Releases model resources if no longer used.
model.close()
```

</div>
</div>
</template>
</v-switch>

---
title: "MediaPipe"
level: 2
---

# MediaPipe

- Le [Framework MediaPipe](https://ai.google.dev/edge/mediapipe/framework?hl=fr) de Google AI pour créer des pipelines de machine learning efficaces sur l'appareil
  - Android
  - iOS
  - Python
  - C++
- [MediaPipe Solutions](https://ai.google.dev/edge/mediapipe/solutions/guide?hl=fr) est une suite de bibliothèques et d’outils pour développer rapidement des projets IA en utilisant des modèles locaux
  - tâches MediaPipe
  - modèles pré-entraînés MediaPipe

---
title: "MediaPipe Solutions"
level: 3
---

# MediaPipe Solutions

<div class="grid grid-cols-12 gap-6 items-center">
<div class="col-span-7 flex justify-center">
  <img src="./assets/mediapipe-solutions-table.png" alt="MediaPipe Solutions Tasks" class="ppt-img-card !max-h-92 bg-white p-1" />
</div>
<div class="col-span-5">

- API LLM Inference
  - Gemma-3N
  - requêtes multimodales
- Etapes :
  - ajouter les dépendances
  - télécharger le modèle sur Hugging Face
  - transférer le modèle sur l’appareil avec `adb`

</div>
</div>

---
title: "Exemple"
level: 3
---

# Exemple

<div class="compact-code space-y-3 max-w-2xl">

```kotlin {lines:false}
dependencies {
    implementation("com.google.mediapipe:tasks-genai:0.10.27")
}
```

```kotlin {lines:false}
// Set the configuration options for the LLM Inference task
val taskOptions = LlmInferenceOptions.builder()
        .setModelPath("/data/local/tmp/llm/model_version.task")
        .setMaxTopK(64)
        .build()

// Create an instance of the LLM Inference task
val llmInference = LlmInference.createFromOptions(context, taskOptions)
```

```kotlin {lines:false}
val result = llmInference.generateResponse(inputPrompt)
logger.atInfo().log("result: $result")
```

</div>

---
title: "MediaPipe Studio"
level: 3
---

# MediaPipe Studio

<div class="grid grid-cols-12 gap-6 items-center">
<div class="col-span-5 space-y-4">
  <img src="./assets/mediapipe-studio-logo.png" alt="Google MediaPipe Studio" class="h-14 object-contain rounded bg-white px-2 py-1" />

- [MediaPipe Studio](https://mediapipe-studio.webapps.google.com/home) est une application Web permettant d'évaluer et de personnaliser les pipelines et les modèles de ML

</div>
<div class="col-span-7 flex justify-center">
  <img src="./assets/mediapipe-studio-demos.png" alt="MediaPipe Studio Demos" class="ppt-img-card !max-h-92" />
</div>
</div>

---
title: "Google AI Edge Gallery"
level: 3
---

# [Google AI Edge Gallery](https://github.com/google-ai-edge/gallery)

<div class="flex justify-center mt-2">
  <img src="./assets/ai-edge-gallery.png" alt="Google AI Edge Gallery" class="ppt-img-card !max-h-92" />
</div>

---
title: "ML avec Kotlin"
level: 1
---

# Programmation Mobile et IA

<div class="agenda-grid">
  <div class="agenda-left">
    <p>Chapitre 3 : Kotlin et IA</p>
    <Toc maxDepth="1" />
  </div>
  <div v-click class="agenda-right" style="--chapter: '8.'">
    <h3>8. ML avec Kotlin</h3>
    <Toc minDepth="2" maxDepth="2" mode="onlyCurrentTree" />
  </div>
</div>

---
title: "AI Friendly"
level: 2
---

# [AI Friendly](https://blog.jetbrains.com/ai/)

<div class="flex justify-center mt-6">
  <img src="./assets/ai-friendly-kotlin.png" alt="AI-Friendly Programming Languages" class="ppt-img-card !max-h-80" />
</div>

---
title: "Kotlin Dataframe"
level: 2
---

# Kotlin Dataframe

<div class="ppt-cols-wide-code items-start">
<div>

- [GitHub — Kotlin/dataframe](https://github.com/Kotlin/dataframe)
- [Documentation officielle](https://kotlin.github.io/dataframe/overview.html)
- [Guide d’analyse de données (Blog JetBrains)](https://blog.jetbrains.com/kotlin/2024/04/a-step-by-step-guide-to-performing-data-analysis-with-kotlin-dataframe/)

<div class="mt-6">
  <img src="./assets/kotlin-dataframe-logo.png" alt="Kotlin DataFrame" class="h-14 object-contain rounded bg-white px-3 py-1.5" />
</div>

</div>
<div class="code-xs">

```kotlin {lines:false}
val df = DataFrame.read("titanic.csv", delimiter = ';')

// filter rows
df.filter { survived && home.endsWith("NY") && age in 10..20 }

// add column
df.add("birthYear") { 1912 - age }

// sort rows
df.sortByDesc { age }

// aggregate data
df.groupBy { pclass }.aggregate {
    maxBy { age }.name into "oldest person"
    count { survived } into "survived"
}
```

</div>
</div>

---
title: "Kandy"
level: 2
---

# Kandy

<div class="grid grid-cols-12 gap-6 items-center">
<div class="col-span-5 space-y-3">

- [Kandy](https://kotlin.github.io/kandy/welcome.html) est une librairie open-source pour la représentation graphique des données pour Kotlin utilisé conjointement avec Dataframe.
- Utilisable dans **Kotlin Notebook** (rendu interactif) ou en projet **Kotlin/JVM** (export PNG, SVG, HTML via `.save()`)

<div class="code-xs">

```kotlin
df.plot {
    bars {
        x(month)
        y(sales)
    }
    layout.title = "Ventes mensuelles"
}
```

</div>

<div>
  <img src="./assets/kandy-logo.png" alt="Kandy" class="h-12 object-contain rounded bg-white px-3 py-1" />
</div>

</div>
<div class="col-span-7 flex justify-center">
  <img src="./assets/kandy-plots.png" alt="Kandy Plots" class="ppt-img-card !max-h-88 bg-white p-1" />
</div>
</div>

---
title: "ML KIT"
level: 2
---

# [ML KIT](https://developers.google.com/ml-kit?hl=fr)

<div class="ppt-cols-wide-code items-start">
<div class="text-[0.94rem]">

- SDK Google clé-en-main pour intégrer du **Machine Learning embarqué** (*on-device*) dans une app mobile
  - Fonctionne **hors ligne**, gratuit et à faible latence
  - **IA générative** avec Gemini Nano (résumé, réécriture, description d’image)
  - **API Vision** : OCR, lecture de codes-barres, détection de visages/objets
  - **API Langage Naturel** : détection de langue, traduction, réponses intelligentes
  - Supporte aussi des modèles personnalisés **LiteRT**

</div>
<div>
  <div class="flex items-center gap-3 mb-2">
    <img src="./assets/mlkit-logo.png" alt="ML Kit" class="h-14 object-contain rounded-lg bg-white p-1.5" />
    <span class="text-sm opacity-85">APIs prêtes à l’emploi </span>
  </div>
<div class="code-xs">

```kotlin
val image = InputImage.fromBitmap(bitmap, 0)
val recognizer = TextRecognition.getClient(
    TextRecognizerOptions.DEFAULT_OPTIONS
)

recognizer.process(image)
    .addOnSuccessListener { visionText ->
        println(visionText.text)
    }
    .addOnFailureListener { e ->
        Log.e("MLKit", "Erreur OCR", e)
    }
```

</div>
</div>
</div>

---
title: "Kotlin DeepLearning"
level: 2
---

# Kotlin DeepLearning

<div class="grid grid-cols-12 gap-4 items-center">
<div class="col-span-8">

- [https://github.com/Kotlin/kotlindl](https://github.com/Kotlin/kotlindl)
- Inspiré de Keras et utilise l’API Java de TensorFlow
- Permet de définir et d’entraîner des réseaux neuronaux

</div>
<div class="col-span-4 flex justify-center">
  <img src="./assets/kotlindl-logo.png" alt="KotlinDL" class="h-22 object-contain rounded-lg bg-white px-3 py-1" />
</div>
</div>

<v-switch>
<template #0>
<div class="mt-3 flex justify-center">
  <img src="./assets/kotlindl-pose.png" alt="KotlinDL Pose Detection" class="ppt-img-card !max-h-52" />
</div>
</template>
<template #1>
<div class="ppt-cols-equal code-2xs mt-2">
<div>

```kotlin {lines:false}
private val lenet5Classic = Sequential.of(
    Input(28L, 28L, 1L),
    Conv2D(filters = 6, kernelSize = intArrayOf(5, 5),
        activation = Activations.Tanh, padding = ConvPadding.SAME),
    AvgPool2D(poolSize = intArrayOf(1, 2, 2, 1),
        strides = intArrayOf(1, 2, 2, 1)),
    Conv2D(filters = 16, kernelSize = intArrayOf(5, 5),
        activation = Activations.Tanh, padding = ConvPadding.SAME),
    AvgPool2D(poolSize = intArrayOf(1, 2, 2, 1),
        strides = intArrayOf(1, 2, 2, 1)),
    Flatten(), // 3136
    Dense(outputSize = 120, activation = Activations.Tanh),
    Dense(outputSize = 84, activation = Activations.Tanh),
    Dense(outputSize = 10, activation = Activations.Linear)
)
```

</div>
<div>

```kotlin {lines:false}
fun main() {
    val (train, test) = mnist()

    lenet5Classic.use {
        it.compile(
            optimizer = Adam(clipGradient = ClipGradientByValue(0.1f)),
            loss = Losses.SOFT_MAX_CROSS_ENTROPY_WITH_LOGITS,
            metric = Metrics.ACCURACY
        )
        it.logSummary()
        it.fit(dataset = train, epochs = 3, batchSize = 1000)

        val acc = it.evaluate(dataset = test, batchSize = 1000)
            .metrics[Metrics.ACCURACY]
        println("Accuracy: $acc")
    }
}
```

</div>
</div>
</template>
</v-switch>

---
title: "LeNet avec KotlinDL"
level: 3
---

# LeNet avec KotlinDL

<div class="text-sm">

- Le Readme de KotlinDL montre comment écrire LeNet
- LeNet est l’exemple de Yann LeCunn en 1989 de premier réseau de neurone à convolution qui a été capable de reconnaître l’écriture manuscrite des chiffres pour les postes US
- L’exemple utilise [mnist](https://yann.lecun.com/exdb/mnist/) qui est une grande base de données de chiffres manuscrits

</div>

<div class="grid grid-cols-12 gap-4 items-center mt-4">
<div class="col-span-8 flex justify-center">
  <img src="./assets/lenet-architecture.png" alt="Architecture LeNet" class="ppt-img-card !max-h-56 bg-white p-2" />
</div>
<div class="col-span-4 flex justify-center">
  <img src="./assets/mnist-digits.png" alt="MNIST Digits" class="ppt-img-card !max-h-40" />
</div>
</div>

---
title: "ONNX Runtime"
level: 2
---

# ONNX Runtime

<div class="grid grid-cols-12 gap-5 items-start">
<div class="col-span-5 text-[0.92rem]">

<div class="mb-2">
  <img src="./assets/onnx-runtime-logo.png" alt="ONNX Runtime" class="h-12 object-contain rounded bg-white px-3 py-1" />
</div>

- **Open Neural Network Exchange**
- [ONNX Runtime](https://onnxruntime.ai/) : accélérateur d’apprentissage et d’inférence multi-plateforme (Microsoft & Facebook, 2017)
- Disponible sur [mobiles](https://onnxruntime.ai/docs/tutorials/mobile/) (Android / iOS)
- Supporte **TensorFlow**, **Keras**, **Scikit-Learn**, **PyTorch**

</div>
<div class="col-span-7 space-y-3">
  <div class="flex justify-center">
    <img src="./assets/onnx-mobile-flow.png" alt="ONNX Runtime Mobile" class="ppt-img-card !max-h-36 bg-white p-1.5" />
  </div>
<div class="code-xs">

```kotlin
val env = OrtEnvironment.getEnvironment()
// Réseau de neurones exporté au format ONNX (PyTorch / TF)
val session = env.createSession("mnist.onnx")

// Tenseur d'entrée : 1 image 28x28 en niveaux de gris
val input = OnnxTensor.createTensor(
    env, FloatBuffer.wrap(pixels28x28), longArrayOf(1, 1, 28, 28)
)

session.run(mapOf("input" to input)).use { res ->
    val probs = (res[0].value as Array<FloatArray>)[0]
    println("Chiffre prédit : ${probs.indices.maxBy { probs[it] }}")
}
```

</div>
</div>
</div>
