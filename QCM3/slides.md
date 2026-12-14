---
favicon: ./assets/favicon.svg
theme: slidev-theme-mobileai
title: QCM 3 — Kotlin et IA
titleTemplate: '%s — MIAGE Nice'
author: Leo Donati
info: |
  ## QCM 3 — Kotlin et IA
  Auto-évaluation — Chapitre 3 : Kotlin et IA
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
    QCM 3 — Kotlin et IA<br />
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

# QCM 3 — Question 1

<QuizQuestion
  quiz-id="qcm3"
  :question-index="1"
  :total-questions="30"
  :slide-page="2"
  id="IA_Q01_siri"
  category="IA et smartphone"
  type="single"
  :is-html="false"
  prompt="Quel a été le premier assistant vocal grand public intégré dans un smartphone ?"
  options-json="[{&quot;text&quot;:&quot;Alexa (Amazon)&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Google Assistant&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Siri (Apple, 2011)&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Cortana (Microsoft)&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 3 — Question 2

<QuizQuestion
  quiz-id="qcm3"
  :question-index="2"
  :total-questions="30"
  :slide-page="3"
  id="IA_Q02_npu"
  category="IA et smartphone"
  type="single"
  :is-html="false"
  prompt="Pourquoi les fabricants ont-ils intégré des NPU (unités de traitement neuronal) dans les processeurs mobiles ?"
  options-json="[{&quot;text&quot;:&quot;Pour permettre la connexion aux réseaux 5G&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Pour remplacer le GPU dans l&#x27;affichage de l&#x27;interface&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Pour accélérer localement les calculs des algorithmes de machine learning (reconnaissance faciale, photo, réalité augmentée)&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Pour augmenter la capacité de stockage du téléphone&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 3 — Question 3

<QuizQuestion
  quiz-id="qcm3"
  :question-index="3"
  :total-questions="30"
  :slide-page="4"
  id="Outils_Q03_local"
  category="Outils IA"
  type="multiple"
  :is-html="false"
  prompt="Parmi les outils suivants, lesquels permettent d'exécuter des LLM localement sur son ordinateur et de les interroger via une API locale ?"
  options-json="[{&quot;text&quot;:&quot;GitHub Models Marketplace&quot;,&quot;weight&quot;:-50},{&quot;text&quot;:&quot;Google AI Studio&quot;,&quot;weight&quot;:-50},{&quot;text&quot;:&quot;LM Studio&quot;,&quot;weight&quot;:50},{&quot;text&quot;:&quot;Ollama&quot;,&quot;weight&quot;:50}]"
  feedback=""
/>

---

# QCM 3 — Question 4

<QuizQuestion
  quiz-id="qcm3"
  :question-index="4"
  :total-questions="30"
  :slide-page="5"
  id="Outils_Q04_github_models"
  category="Outils IA"
  type="single"
  :is-html="false"
  prompt="Pour utiliser les modèles de GitHub Models Marketplace via l'API REST, que sert-on comme clé d'API ?"
  options-json="[{&quot;text&quot;:&quot;Un Personal Access Token du compte GitHub&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Le fichier google-services.json&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;La clé SSH utilisée pour pousser sur GitHub&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Aucune clé, l&#x27;accès est anonyme&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 3 — Question 5

<QuizQuestion
  quiz-id="qcm3"
  :question-index="5"
  :total-questions="30"
  :slide-page="6"
  id="Outils_Q05_android_cli"
  category="Outils IA"
  type="multiple"
  :is-html="false"
  prompt="Parmi les affirmations suivantes sur android cli et les android skills, lesquelles sont vraies ?"
  options-json="[{&quot;text&quot;:&quot;android cli permet de créer rapidement une application Android ou KMP, à la main ou via un outil agentique&quot;,&quot;weight&quot;:33.33333},{&quot;text&quot;:&quot;Les android skills donnent aux agents accès à une base de connaissances Android (migration XML vers Compose, Navigation 3, etc.)&quot;,&quot;weight&quot;:33.33333},{&quot;text&quot;:&quot;android cli peut afficher les aperçus Jetpack Compose sous forme d'image et gérer les appareils virtuels&quot;,&quot;weight&quot;:33.33333},{&quot;text&quot;:&quot;android cli est un LLM embarqué dans les smartphones Android&quot;,&quot;weight&quot;:-50},{&quot;text&quot;:&quot;Les android skills ne sont utilisables qu'en Python&quot;,&quot;weight&quot;:-50}]"
  feedback=""
/>

---

# QCM 3 — Question 6

<QuizQuestion
  quiz-id="qcm3"
  :question-index="6"
  :total-questions="30"
  :slide-page="7"
  id="Google_Q06_gemma"
  category="Google AI et Gemini"
  type="single"
  :is-html="false"
  prompt="Qu'est-ce qui distingue les modèles Gemma des modèles Gemini Pro / Flash ?"
  options-json="[{&quot;text&quot;:&quot;Ce sont des modèles accessibles uniquement via Vertex AI&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Ce sont des modèles qui ne traitent que des images&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Ce sont des modèles exclusivement dédiés à la génération de vidéos&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Ce sont des modèles ouverts conçus pour une exécution locale ou embarquée&quot;,&quot;weight&quot;:100}]"
  feedback=""
/>

---

# QCM 3 — Question 7

<QuizQuestion
  quiz-id="qcm3"
  :question-index="7"
  :total-questions="30"
  :slide-page="8"
  id="Google_Q07_cle_api"
  category="Google AI et Gemini"
  type="multiple"
  :is-html="false"
  prompt="À quoi sert une clé d'API pour interroger un LLM comme Gemini ?"
  options-json="[{&quot;text&quot;:&quot;À chiffrer les réponses du modèle sur le téléphone&quot;,&quot;weight&quot;:-50},{&quot;text&quot;:&quot;À choisir automatiquement le meilleur modèle&quot;,&quot;weight&quot;:-50},{&quot;text&quot;:&quot;À la facturation de l'usage&quot;,&quot;weight&quot;:50},{&quot;text&quot;:&quot;À l'authentification de l'appelant&quot;,&quot;weight&quot;:50}]"
  feedback=""
/>

---

# QCM 3 — Question 8

<QuizQuestion
  quiz-id="qcm3"
  :question-index="8"
  :total-questions="30"
  :slide-page="9"
  id="Google_Q08_secrets_plugin"
  category="Google AI et Gemini"
  type="single"
  :is-html="false"
  prompt="Dans une application Android qui appelle directement l'API Gemini, comment le cours recommande-t-il de gérer la clé d'API ?"
  options-json="[{&quot;text&quot;:&quot;Avec le Secrets Gradle Plugin, la clé étant placée dans local.properties&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;En l&#x27;écrivant en dur dans le code source d&#x27;un composable&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;En la passant comme paramètre dans l&#x27;URL de navigation&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;En la stockant dans le fichier libs.versions.toml&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 3 — Question 9

<QuizQuestion
  quiz-id="qcm3"
  :question-index="9"
  :total-questions="30"
  :slide-page="10"
  id="Google_Q09_firebase_avantage"
  category="Google AI et Gemini"
  type="single"
  :is-html="false"
  prompt="Quel est l'avantage principal de passer par Firebase AI Logic pour appeler Gemini depuis une application Android ?"
  options-json="[{&quot;text&quot;:&quot;Firebase sert d&#x27;intermédiaire entre l&#x27;app et le LLM : la clé d&#x27;API n&#x27;est pas exposée côté client&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Firebase rend tous les appels aux modèles gratuits sans limite&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Firebase remplace Jetpack Compose pour afficher les réponses&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Le modèle Gemini est téléchargé et exécuté sur le téléphone&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 3 — Question 10

<QuizQuestion
  quiz-id="qcm3"
  :question-index="10"
  :total-questions="30"
  :slide-page="11"
  id="Google_Q10_firebase_etapes"
  category="Google AI et Gemini"
  type="single"
  :is-html="false"
  prompt="Lors de la mise en place de Firebase AI Logic, quel fichier de configuration télécharge-t-on depuis la console Firebase pour l'ajouter au projet Android Studio ?"
  options-json="[{&quot;text&quot;:&quot;local.properties&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;mcp.json&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;google-services.json&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;project.yaml&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 3 — Question 11

<QuizQuestion
  quiz-id="qcm3"
  :question-index="11"
  :total-questions="30"
  :slide-page="12"
  id="REST_Q11_standard"
  category="LLM via API REST"
  type="single"
  :is-html="false"
  prompt="Pourquoi le format de l'API OpenAI est-il devenu un standard de fait ?"
  options-json="[{&quot;text&quot;:&quot;C&#x27;est le seul format compatible avec Kotlin&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;OpenAI a été le premier à fournir une API REST pour les modèles génératifs, et les autres fournisseurs (et serveurs locaux) ont repris ce format&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Parce qu&#x27;il n&#x27;utilise pas JSON&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;C&#x27;est une norme officielle publiée par le W3C&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 3 — Question 12

<QuizQuestion
  quiz-id="qcm3"
  :question-index="12"
  :total-questions="30"
  :slide-page="13"
  id="REST_Q12_roles"
  category="LLM via API REST"
  type="single"
  :is-html="false"
  prompt="Quels sont les trois rôles des messages dans une requête de « chat completion » au format OpenAI ?"
  options-json="[{&quot;text&quot;:&quot;prompt, context, tool&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;system, user, assistant&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;admin, user, guest&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;client, server, proxy&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 3 — Question 13

<QuizQuestion
  quiz-id="qcm3"
  :question-index="13"
  :total-questions="30"
  :slide-page="14"
  id="REST_Q13_obligatoires"
  category="LLM via API REST"
  type="multiple"
  :is-html="false"
  prompt="Dans le corps JSON d'une requête de chat completion, quels champs sont obligatoires ?"
  options-json="[{&quot;text&quot;:&quot;max_tokens&quot;,&quot;weight&quot;:-33.33333},{&quot;text&quot;:&quot;stream&quot;,&quot;weight&quot;:-33.33333},{&quot;text&quot;:&quot;messages&quot;,&quot;weight&quot;:50},{&quot;text&quot;:&quot;temperature&quot;,&quot;weight&quot;:-33.33333},{&quot;text&quot;:&quot;model&quot;,&quot;weight&quot;:50}]"
  feedback=""
/>

---

# QCM 3 — Question 14

<QuizQuestion
  quiz-id="qcm3"
  :question-index="14"
  :total-questions="30"
  :slide-page="15"
  id="REST_Q14_temperature"
  category="LLM via API REST"
  type="single"
  :is-html="false"
  prompt="Que se passe-t-il si l'on diminue la valeur du paramètre temperature dans la requête ?"
  options-json="[{&quot;text&quot;:&quot;Le modèle change automatiquement de fournisseur&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;La sortie devient plus déterministe (moins aléatoire)&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Le modèle répond plus rapidement car il utilise moins de tokens&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;La réponse devient plus longue&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 3 — Question 15

<QuizQuestion
  quiz-id="qcm3"
  :question-index="15"
  :total-questions="30"
  :slide-page="16"
  id="REST_Q15_contexte"
  category="LLM via API REST"
  type="single"
  :is-html="false"
  prompt="Pourquoi la classe Character du cours conserve-t-elle la liste des messages, y compris ceux de rôle « assistant » renvoyés par le modèle ?"
  options-json="[{&quot;text&quot;:&quot;Parce que le serveur refuse une requête qui ne contient qu&#x27;un seul message&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Pour compresser les réponses avant de les afficher&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Pour pouvoir facturer l&#x27;utilisateur à la fin de la session&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Parce que l&#x27;API est sans état : il faut renvoyer l&#x27;historique à chaque requête pour maintenir le contexte de la conversation&quot;,&quot;weight&quot;:100}]"
  feedback="Avec Ktor (client HTTP, POST, logging) et kotlinx.serialization (JSON), on renvoie à chaque appel le prompt system et tout l'historique."
/>

---

# QCM 3 — Question 16

<QuizQuestion
  quiz-id="qcm3"
  :question-index="16"
  :total-questions="30"
  :slide-page="17"
  id="MCP_Q16_definition"
  category="MCP"
  type="single"
  :is-html="false"
  prompt="Qu'est-ce que le Model Context Protocol (MCP) ?"
  options-json="[{&quot;text&quot;:&quot;Un protocole de compression des prompts&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Un protocole standardisé permettant à un LLM de dialoguer avec des outils, bases de données, API ou environnements externes sans intégration spécifique à chaque modèle&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Un format de fichier pour stocker les poids d&#x27;un modèle sur un smartphone&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Une bibliothèque Google pour entraîner des réseaux de neurones&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 3 — Question 17

<QuizQuestion
  quiz-id="qcm3"
  :question-index="17"
  :total-questions="30"
  :slide-page="18"
  id="MCP_Q17_capacites"
  category="MCP"
  type="matching"
  :is-html="false"
  prompt="Associez chaque type de capacité d'un serveur MCP à sa description."
  options-json="{&quot;pairs&quot;:[{&quot;left&quot;:&quot;tools&quot;,&quot;right&quot;:&quot;Offrir des outils que le LLM peut invoquer&quot;},{&quot;left&quot;:&quot;ressources&quot;,&quot;right&quot;:&quot;Donner accès à des données (BD, Internet, filesystem)&quot;},{&quot;left&quot;:&quot;prompts&quot;,&quot;right&quot;:&quot;Fournir des prompts prêts à l'emploi&quot;}],&quot;rightChoices&quot;:[&quot;Fournir des prompts prêts à l'emploi&quot;,&quot;Donner accès à des données (BD, Internet, filesystem)&quot;,&quot;Offrir des outils que le LLM peut invoquer&quot;]}"
  feedback=""
/>

---

# QCM 3 — Question 18

<QuizQuestion
  quiz-id="qcm3"
  :question-index="18"
  :total-questions="30"
  :slide-page="19"
  id="MCP_Q18_origine"
  category="MCP"
  type="single"
  :is-html="false"
  prompt="Quelle entreprise a introduit le protocole MCP (novembre 2024), adopté ensuite par OpenAI et Google DeepMind ?"
  options-json="[{&quot;text&quot;:&quot;JetBrains&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Meta&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Microsoft&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Anthropic&quot;,&quot;weight&quot;:100}]"
  feedback=""
/>

---

# QCM 3 — Question 19

<QuizQuestion
  quiz-id="qcm3"
  :question-index="19"
  :total-questions="30"
  :slide-page="20"
  id="MCP_Q19_client_serveur"
  category="MCP"
  type="single"
  :is-html="false"
  prompt="Dans l'architecture MCP, quel est le rôle d'un serveur MCP ?"
  options-json="[{&quot;text&quot;:&quot;Le LLM lui-même, hébergé dans le cloud&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Un programme externe (local ou distant) qui implémente le protocole et publie ses capacités&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;L&#x27;IDE ou l&#x27;application de chat qui interroge le LLM&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Un annuaire qui recense les serveurs disponibles&quot;,&quot;weight&quot;:0}]"
  feedback="Le client MCP est construit autour d'un LLM (IDE, application de chat...) et invoque les services publiés par les serveurs."
/>

---

# QCM 3 — Question 20

<QuizQuestion
  quiz-id="qcm3"
  :question-index="20"
  :total-questions="30"
  :slide-page="21"
  id="MCP_Q20_kotlin_sdk"
  category="MCP"
  type="single"
  :is-html="false"
  prompt="Le MCP Kotlin SDK est composé de trois modules. Lequel permet de créer un serveur MCP et d'y ajouter des outils (en s'appuyant sur Ktor) ?"
  options-json="[{&quot;text&quot;:&quot;kotlin-sdk-server&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;kotlin-sdk-core&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;kotlin-sdk-ktor&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;kotlin-sdk-client&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 3 — Question 21

<QuizQuestion
  quiz-id="qcm3"
  :question-index="21"
  :total-questions="30"
  :slide-page="22"
  id="Koog_Q21_definition"
  category="Agents Koog et protocoles"
  type="single"
  :is-html="false"
  prompt="Qu'est-ce que Koog ?"
  options-json="[{&quot;text&quot;:&quot;Un framework open source de JetBrains pour construire des agents IA en Kotlin / JVM&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Un outil Google pour convertir des modèles TensorFlow&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Un serveur MCP officiel de GitHub&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Un LLM développé par JetBrains&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 3 — Question 22

<QuizQuestion
  quiz-id="qcm3"
  :question-index="22"
  :total-questions="30"
  :slide-page="23"
  id="Koog_Q22_architecture"
  category="Agents Koog et protocoles"
  type="matching"
  :is-html="false"
  prompt="Associez chaque composant de l'architecture d'un agent Koog à son rôle."
  options-json="{&quot;pairs&quot;:[{&quot;left&quot;:&quot;prompt executor&quot;,&quot;right&quot;:&quot;Gère et exécute les prompts pour interagir avec le LLM&quot;},{&quot;left&quot;:&quot;strategy&quot;,&quot;right&quot;:&quot;Définit le workflow de l'agent (graphe, fonction ou planner)&quot;},{&quot;left&quot;:&quot;tools&quot;,&quot;right&quot;:&quot;Permettent d'interagir avec des sources externes ou des services&quot;},{&quot;left&quot;:&quot;features&quot;,&quot;right&quot;:&quot;Augmentent les capacités de l'agent (mémoire, tracing...)&quot;}],&quot;rightChoices&quot;:[&quot;Définit le workflow de l'agent (graphe, fonction ou planner)&quot;,&quot;Augmentent les capacités de l'agent (mémoire, tracing...)&quot;,&quot;Gère et exécute les prompts pour interagir avec le LLM&quot;,&quot;Permettent d'interagir avec des sources externes ou des services&quot;]}"
  feedback=""
/>

---

# QCM 3 — Question 23

<QuizQuestion
  quiz-id="qcm3"
  :question-index="23"
  :total-questions="30"
  :slide-page="24"
  id="Koog_Q23_tool"
  category="Agents Koog et protocoles"
  type="single"
  :is-html="true"
  prompt="Comment définit-on un outil (tool) utilisable par un agent Koog ?"
  options-json="[{&quot;text&quot;:&quot;Une entrée dans le fichier libs.versions.toml&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Une classe Java héritant de Thread et déclarée dans le manifeste Android&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Une fonction composable annotée avec &lt;code&gt;@Composable&lt;/code&gt;&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Une fonction Kotlin annotée avec &lt;code&gt;@Tool&lt;/code&gt; et &lt;code&gt;@LLMDescription&lt;/code&gt;, ajoutée à un &lt;code&gt;ToolRegistry&lt;/code&gt; passé à l&#x27;agent&quot;,&quot;weight&quot;:100}]"
  feedback=""
/>

---

# QCM 3 — Question 24

<QuizQuestion
  quiz-id="qcm3"
  :question-index="24"
  :total-questions="30"
  :slide-page="25"
  id="Koog_Q24_iterations"
  category="Agents Koog et protocoles"
  type="single"
  :is-html="false"
  prompt="Pourquoi doit-on limiter le nombre d'itérations d'un agent Koog ?"
  options-json="[{&quot;text&quot;:&quot;Parce que Koog ne peut appeler qu&#x27;un seul outil par session&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Pour accélérer la compilation du projet&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Pour réduire la taille du modèle en mémoire&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Pour empêcher l&#x27;agent d&#x27;entrer dans une boucle infinie&quot;,&quot;weight&quot;:100}]"
  feedback=""
/>

---

# QCM 3 — Question 25

<QuizQuestion
  quiz-id="qcm3"
  :question-index="25"
  :total-questions="30"
  :slide-page="26"
  id="Koog_Q25_typologies"
  category="Agents Koog et protocoles"
  type="single"
  :is-html="false"
  prompt="Quel type d'agent Koog donne un contrôle total des étapes du workflow, avec plusieurs LLM, validation et boucles ?"
  options-json="[{&quot;text&quot;:&quot;Functional&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Basic&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Graph-based&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Planner&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 3 — Question 26

<QuizQuestion
  quiz-id="qcm3"
  :question-index="26"
  :total-questions="30"
  :slide-page="27"
  id="Koog_Q26_protocoles"
  category="Agents Koog et protocoles"
  type="matching"
  :is-html="false"
  prompt="Associez chaque protocole ou API à sa description."
  options-json="{&quot;pairs&quot;:[{&quot;left&quot;:&quot;A2A&quot;,&quot;right&quot;:&quot;Protocole de communication standardisé entre deux agents IA&quot;},{&quot;left&quot;:&quot;ACP&quot;,&quot;right&quot;:&quot;Protocole bidirectionnel entre une application cliente (typiquement un IDE) et un agent&quot;},{&quot;left&quot;:&quot;A2UI&quot;,&quot;right&quot;:&quot;Renderer permettant à un agent de générer des interfaces à base de composables sans exécuter de code&quot;},{&quot;left&quot;:&quot;AppFunctions&quot;,&quot;right&quot;:&quot;API Jetpack qui transforme une app Android en serveur MCP local&quot;}],&quot;rightChoices&quot;:[&quot;Renderer permettant à un agent de générer des interfaces à base de composables sans exécuter de code&quot;,&quot;Protocole bidirectionnel entre une application cliente (typiquement un IDE) et un agent&quot;,&quot;Protocole de communication standardisé entre deux agents IA&quot;,&quot;API Jetpack qui transforme une app Android en serveur MCP local&quot;]}"
  feedback=""
/>

---

# QCM 3 — Question 27

<QuizQuestion
  quiz-id="qcm3"
  :question-index="27"
  :total-questions="30"
  :slide-page="28"
  id="Edge_Q27_definition"
  category="Edge AI et ML"
  type="single"
  :is-html="false"
  prompt="Que désigne l'Edge AI ?"
  options-json="[{&quot;text&quot;:&quot;L&#x27;exécution d&#x27;algorithmes d&#x27;IA directement sur l&#x27;appareil (smartphone, capteur) plutôt que dans le cloud&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;L&#x27;intégration d&#x27;un navigateur dans un IDE agentique&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;L&#x27;entraînement de modèles sur des grappes de serveurs GPU&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;L&#x27;utilisation d&#x27;un LLM hébergé sur un serveur distant via une API REST&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 3 — Question 28

<QuizQuestion
  quiz-id="qcm3"
  :question-index="28"
  :total-questions="30"
  :slide-page="29"
  id="Edge_Q28_avantages"
  category="Edge AI et ML"
  type="multiple"
  :is-html="false"
  prompt="Parmi les propositions suivantes, lesquelles sont des avantages d'un modèle embarqué comme Gemini Nano ?"
  options-json="[{&quot;text&quot;:&quot;Les données sensibles sont traitées localement&quot;,&quot;weight&quot;:25},{&quot;text&quot;:&quot;Le fonctionnement est possible sans connexion internet&quot;,&quot;weight&quot;:25},{&quot;text&quot;:&quot;Le modèle est plus performant que les grands modèles du cloud&quot;,&quot;weight&quot;:-100},{&quot;text&quot;:&quot;La latence est réduite&quot;,&quot;weight&quot;:25},{&quot;text&quot;:&quot;Les coûts sont réduits par rapport aux appels d'une API payante&quot;,&quot;weight&quot;:25}]"
  feedback=""
/>

---

# QCM 3 — Question 29

<QuizQuestion
  quiz-id="qcm3"
  :question-index="29"
  :total-questions="30"
  :slide-page="30"
  id="Edge_Q29_aicore"
  category="Edge AI et ML"
  type="single"
  :is-html="false"
  prompt="Gemini Nano s'exécute sur les téléphones Android compatibles grâce à un service système. Lequel ?"
  options-json="[{&quot;text&quot;:&quot;Firebase AI Logic&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;AICore&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;LiteRT-LM CLI&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;MediaPipe Studio&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 3 — Question 30

<QuizQuestion
  quiz-id="qcm3"
  :question-index="30"
  :total-questions="30"
  :slide-page="31"
  id="Edge_Q30_litert"
  category="Edge AI et ML"
  type="truefalse"
  :is-html="false"
  prompt="LiteRT est le nouveau nom de TensorFlow Lite, l'environnement d'exécution de Google pour l'IA sur l'appareil."
  options-json="[{&quot;text&quot;:&quot;Faux&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Vrai&quot;,&quot;weight&quot;:100}]"
  feedback=""
/>

---

# Bilan & Note finale

<QuizSummary
  quiz-id="qcm3"
  :total-questions="30"
  questions-meta-json="[{&quot;index&quot;:1,&quot;id&quot;:&quot;IA_Q01_siri&quot;,&quot;category&quot;:&quot;IA et smartphone&quot;,&quot;slidePage&quot;:2},{&quot;index&quot;:2,&quot;id&quot;:&quot;IA_Q02_npu&quot;,&quot;category&quot;:&quot;IA et smartphone&quot;,&quot;slidePage&quot;:3},{&quot;index&quot;:3,&quot;id&quot;:&quot;Outils_Q03_local&quot;,&quot;category&quot;:&quot;Outils IA&quot;,&quot;slidePage&quot;:4},{&quot;index&quot;:4,&quot;id&quot;:&quot;Outils_Q04_github_models&quot;,&quot;category&quot;:&quot;Outils IA&quot;,&quot;slidePage&quot;:5},{&quot;index&quot;:5,&quot;id&quot;:&quot;Outils_Q05_android_cli&quot;,&quot;category&quot;:&quot;Outils IA&quot;,&quot;slidePage&quot;:6},{&quot;index&quot;:6,&quot;id&quot;:&quot;Google_Q06_gemma&quot;,&quot;category&quot;:&quot;Google AI et Gemini&quot;,&quot;slidePage&quot;:7},{&quot;index&quot;:7,&quot;id&quot;:&quot;Google_Q07_cle_api&quot;,&quot;category&quot;:&quot;Google AI et Gemini&quot;,&quot;slidePage&quot;:8},{&quot;index&quot;:8,&quot;id&quot;:&quot;Google_Q08_secrets_plugin&quot;,&quot;category&quot;:&quot;Google AI et Gemini&quot;,&quot;slidePage&quot;:9},{&quot;index&quot;:9,&quot;id&quot;:&quot;Google_Q09_firebase_avantage&quot;,&quot;category&quot;:&quot;Google AI et Gemini&quot;,&quot;slidePage&quot;:10},{&quot;index&quot;:10,&quot;id&quot;:&quot;Google_Q10_firebase_etapes&quot;,&quot;category&quot;:&quot;Google AI et Gemini&quot;,&quot;slidePage&quot;:11},{&quot;index&quot;:11,&quot;id&quot;:&quot;REST_Q11_standard&quot;,&quot;category&quot;:&quot;LLM via API REST&quot;,&quot;slidePage&quot;:12},{&quot;index&quot;:12,&quot;id&quot;:&quot;REST_Q12_roles&quot;,&quot;category&quot;:&quot;LLM via API REST&quot;,&quot;slidePage&quot;:13},{&quot;index&quot;:13,&quot;id&quot;:&quot;REST_Q13_obligatoires&quot;,&quot;category&quot;:&quot;LLM via API REST&quot;,&quot;slidePage&quot;:14},{&quot;index&quot;:14,&quot;id&quot;:&quot;REST_Q14_temperature&quot;,&quot;category&quot;:&quot;LLM via API REST&quot;,&quot;slidePage&quot;:15},{&quot;index&quot;:15,&quot;id&quot;:&quot;REST_Q15_contexte&quot;,&quot;category&quot;:&quot;LLM via API REST&quot;,&quot;slidePage&quot;:16},{&quot;index&quot;:16,&quot;id&quot;:&quot;MCP_Q16_definition&quot;,&quot;category&quot;:&quot;MCP&quot;,&quot;slidePage&quot;:17},{&quot;index&quot;:17,&quot;id&quot;:&quot;MCP_Q17_capacites&quot;,&quot;category&quot;:&quot;MCP&quot;,&quot;slidePage&quot;:18},{&quot;index&quot;:18,&quot;id&quot;:&quot;MCP_Q18_origine&quot;,&quot;category&quot;:&quot;MCP&quot;,&quot;slidePage&quot;:19},{&quot;index&quot;:19,&quot;id&quot;:&quot;MCP_Q19_client_serveur&quot;,&quot;category&quot;:&quot;MCP&quot;,&quot;slidePage&quot;:20},{&quot;index&quot;:20,&quot;id&quot;:&quot;MCP_Q20_kotlin_sdk&quot;,&quot;category&quot;:&quot;MCP&quot;,&quot;slidePage&quot;:21},{&quot;index&quot;:21,&quot;id&quot;:&quot;Koog_Q21_definition&quot;,&quot;category&quot;:&quot;Agents Koog et protocoles&quot;,&quot;slidePage&quot;:22},{&quot;index&quot;:22,&quot;id&quot;:&quot;Koog_Q22_architecture&quot;,&quot;category&quot;:&quot;Agents Koog et protocoles&quot;,&quot;slidePage&quot;:23},{&quot;index&quot;:23,&quot;id&quot;:&quot;Koog_Q23_tool&quot;,&quot;category&quot;:&quot;Agents Koog et protocoles&quot;,&quot;slidePage&quot;:24},{&quot;index&quot;:24,&quot;id&quot;:&quot;Koog_Q24_iterations&quot;,&quot;category&quot;:&quot;Agents Koog et protocoles&quot;,&quot;slidePage&quot;:25},{&quot;index&quot;:25,&quot;id&quot;:&quot;Koog_Q25_typologies&quot;,&quot;category&quot;:&quot;Agents Koog et protocoles&quot;,&quot;slidePage&quot;:26},{&quot;index&quot;:26,&quot;id&quot;:&quot;Koog_Q26_protocoles&quot;,&quot;category&quot;:&quot;Agents Koog et protocoles&quot;,&quot;slidePage&quot;:27},{&quot;index&quot;:27,&quot;id&quot;:&quot;Edge_Q27_definition&quot;,&quot;category&quot;:&quot;Edge AI et ML&quot;,&quot;slidePage&quot;:28},{&quot;index&quot;:28,&quot;id&quot;:&quot;Edge_Q28_avantages&quot;,&quot;category&quot;:&quot;Edge AI et ML&quot;,&quot;slidePage&quot;:29},{&quot;index&quot;:29,&quot;id&quot;:&quot;Edge_Q29_aicore&quot;,&quot;category&quot;:&quot;Edge AI et ML&quot;,&quot;slidePage&quot;:30},{&quot;index&quot;:30,&quot;id&quot;:&quot;Edge_Q30_litert&quot;,&quot;category&quot;:&quot;Edge AI et ML&quot;,&quot;slidePage&quot;:31}]"
/>
