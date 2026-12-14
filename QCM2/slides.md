---
favicon: ./assets/favicon.svg
theme: slidev-theme-mobileai
title: QCM 2 — Android Moderne
titleTemplate: '%s — MIAGE Nice'
author: Leo Donati
info: |
  ## QCM 2 — Android Moderne
  Auto-évaluation — Chapitre 2 : Android Moderne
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
    QCM 2 — Android Moderne<br />
    <span style="font-size: 0.55em; font-weight: 400; opacity: 0.85;">45 questions — Auto-évaluation notée sur 20</span>
  </h1>
  <div class="mt-6 flex gap-3">
    <button type="button" class="quiz-btn primary" @click="$slidev.nav.go(2)">
      Commencer le QCM →
    </button>
    <button type="button" class="quiz-btn secondary" @click="$slidev.nav.go(47)">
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

# QCM 2 — Question 1

<QuizQuestion
  quiz-id="qcm2"
  :question-index="1"
  :total-questions="45"
  :slide-page="2"
  id="Compose_Q01_declaratif"
  category="Jetpack Compose"
  type="single"
  :is-html="false"
  prompt="Qu'est-ce qui caractérise l'approche déclarative de Jetpack Compose ?"
  options-json="[{&quot;text&quot;:&quot;On met à jour manuellement l&#x27;arbre des vues à chaque changement de données&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;On décrit pas à pas les modifications à appliquer aux vues avec des appels setXXX()&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;On décrit ce que l&#x27;interface doit être en fonction de l&#x27;état, et le framework décide comment la mettre à jour&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;On définit les vues dans des fichiers XML que l&#x27;on manipule ensuite depuis le code Kotlin&quot;,&quot;weight&quot;:0}]"
  feedback="Compose, comme SwiftUI ou React, déclare le résultat attendu et non les étapes : l'UI est une fonction de l'état."
/>

---

# QCM 2 — Question 2

<QuizQuestion
  quiz-id="qcm2"
  :question-index="2"
  :total-questions="45"
  :slide-page="3"
  id="Compose_Q02_composable"
  category="Jetpack Compose"
  type="multiple"
  :is-html="true"
  prompt="Parmi les affirmations suivantes sur une fonction &lt;b&gt;composable&lt;/b&gt;, lesquelles sont vraies ?"
  options-json="[{&quot;text&quot;:&quot;Sa responsabilité est d'émettre un élément d'interface utilisateur et elle ne renvoie rien (Unit)&quot;,&quot;weight&quot;:33.33333},{&quot;text&quot;:&quot;Elle doit renvoyer un objet View que l'activité ajoute à l'écran&quot;,&quot;weight&quot;:-50},{&quot;text&quot;:&quot;Elle doit obligatoirement être une méthode d'une classe héritant de Activity&quot;,&quot;weight&quot;:-50},{&quot;text&quot;:&quot;Ses paramètres représentent l'état dont dépend l'interface&quot;,&quot;weight&quot;:33.33333},{&quot;text&quot;:&quot;Elle est annotée avec &lt;code&gt;@Composable&lt;/code&gt;&quot;,&quot;weight&quot;:33.33333}]"
  feedback=""
/>

---

# QCM 2 — Question 3

<QuizQuestion
  quiz-id="qcm2"
  :question-index="3"
  :total-questions="45"
  :slide-page="4"
  id="Compose_Q03_recomposition"
  category="Jetpack Compose"
  type="single"
  :is-html="false"
  prompt="Dans Jetpack Compose, qu'appelle-t-on la recomposition ?"
  options-json="[{&quot;text&quot;:&quot;La ré-exécution des composables concernés lorsque l&#x27;état qu&#x27;ils lisent change, pour produire une nouvelle version de l&#x27;UI&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;La compilation incrémentale des fonctions composables par Gradle&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Le redémarrage complet de l&#x27;activité après une rotation de l&#x27;écran&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;La création de la composition lors de la première exécution des composables&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 2 — Question 4

<QuizQuestion
  quiz-id="qcm2"
  :question-index="4"
  :total-questions="45"
  :slide-page="5"
  id="Compose_Q04_variable_locale"
  category="Jetpack Compose"
  type="single"
  :is-html="true"
  prompt="Un composable déclare une simple variable locale &lt;code&gt;var compteur = 0&lt;/code&gt; et l'incrémente au clic sur un bouton. Que se passe-t-il ?"
  options-json="[{&quot;text&quot;:&quot;La valeur est automatiquement sauvegardée dans le ViewModel&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;L&#x27;affichage ne se met pas à jour : la variable n&#x27;est pas observée par Compose et elle est réinitialisée à chaque recomposition&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Le compilateur refuse de compiler le composable&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;L&#x27;affichage se met correctement à jour à chaque clic&quot;,&quot;weight&quot;:0}]"
  feedback="Pour conserver un état il faut à la fois un état observable (mutableStateOf) et le mémoriser dans la composition (remember)."
/>

---

# QCM 2 — Question 5

<QuizQuestion
  quiz-id="qcm2"
  :question-index="5"
  :total-questions="45"
  :slide-page="6"
  id="Compose_Q05_remember"
  category="Jetpack Compose"
  type="single"
  :is-html="true"
  prompt="Dans l'instruction &lt;code&gt;var revenue by remember { mutableStateOf(0) }&lt;/code&gt;, quel est le rôle de &lt;code&gt;remember&lt;/code&gt; ?"
  options-json="[{&quot;text&quot;:&quot;Exécuter le calcul de la valeur dans une coroutine en arrière-plan&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Sauvegarder la valeur sur le disque pour qu&#x27;elle survive à la fermeture de l&#x27;application&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Rendre la valeur observable pour déclencher la recomposition&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Mémoriser la valeur dans la Composition lors de la composition initiale et la restituer lors des recompositions&quot;,&quot;weight&quot;:100}]"
  feedback="C'est mutableStateOf qui rend la valeur observable ; remember la rend persistante entre les recompositions."
/>

---

# QCM 2 — Question 6

<QuizQuestion
  quiz-id="qcm2"
  :question-index="6"
  :total-questions="45"
  :slide-page="7"
  id="Compose_Q06_state_hoisting"
  category="Jetpack Compose"
  type="single"
  :is-html="false"
  prompt="Dans le cadre du « state hoisting » (remontée de l'état), où faut-il héberger un état partagé ?"
  options-json="[{&quot;text&quot;:&quot;Dans une variable globale (top-level) du fichier Kotlin&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Dans le plus petit ancêtre commun à tous les composables qui lisent et/ou écrivent cet état&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Dans chaque composable qui l&#x27;utilise, sous forme de copie locale&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Toujours dans le composable racine passé à setContent&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 2 — Question 7

<QuizQuestion
  quiz-id="qcm2"
  :question-index="7"
  :total-questions="45"
  :slide-page="8"
  id="Compose_Q07_modifier_ordre"
  category="Jetpack Compose"
  type="single"
  :is-html="true"
  prompt="On compare &lt;code&gt;Modifier.padding(16.dp).clickable { ... }&lt;/code&gt; et &lt;code&gt;Modifier.clickable { ... }.padding(16.dp)&lt;/code&gt;. Quelle affirmation est correcte ?"
  options-json="[{&quot;text&quot;:&quot;Dans les deux cas le padding est ignoré car clickable redéfinit la taille&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;La première écriture ne compile pas car clickable doit être appelé en premier&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Dans le second cas la zone cliquable inclut le padding, dans le premier cas elle ne l&#x27;inclut pas&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Les deux écritures sont strictement équivalentes&quot;,&quot;weight&quot;:0}]"
  feedback="L'ordre d'appel des fonctions de Modifier est important : chaque modificateur s'applique au résultat du précédent."
/>

---

# QCM 2 — Question 8

<QuizQuestion
  quiz-id="qcm2"
  :question-index="8"
  :total-questions="45"
  :slide-page="9"
  id="Compose_Q08_conteneurs"
  category="Jetpack Compose"
  type="multiple"
  :is-html="false"
  prompt="Parmi ces composables, lesquels sont des conteneurs destinés à placer plusieurs composables à l'intérieur ?"
  options-json="[{&quot;text&quot;:&quot;Scaffold&quot;,&quot;weight&quot;:33.33333},{&quot;text&quot;:&quot;Text&quot;,&quot;weight&quot;:-50},{&quot;text&quot;:&quot;Icon&quot;,&quot;weight&quot;:-50},{&quot;text&quot;:&quot;Column&quot;,&quot;weight&quot;:33.33333},{&quot;text&quot;:&quot;Row&quot;,&quot;weight&quot;:33.33333}]"
  feedback=""
/>

---

# QCM 2 — Question 9

<QuizQuestion
  quiz-id="qcm2"
  :question-index="9"
  :total-questions="45"
  :slide-page="10"
  id="VM_Q09_role"
  category="ViewModel et flux"
  type="single"
  :is-html="false"
  prompt="Quel est l'avantage principal d'un ViewModel par rapport à un état stocké dans un composable avec remember ?"
  options-json="[{&quot;text&quot;:&quot;Il conserve les données de l&#x27;UI lors des changements de configuration (rotation d&#x27;écran) et centralise la logique hors de l&#x27;UI&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Il supprime le besoin de recomposition&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Il remplace la couche de données et accède directement à la base SQLite&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Il permet de dessiner les composants Material plus rapidement&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 2 — Question 10

<QuizQuestion
  quiz-id="qcm2"
  :question-index="10"
  :total-questions="45"
  :slide-page="11"
  id="VM_Q10_udf"
  category="ViewModel et flux"
  type="single"
  :is-html="false"
  prompt="Que signifie le principe UDF (Unidirectional Data Flow) dans une application Compose ?"
  options-json="[{&quot;text&quot;:&quot;Chaque composable possède sa propre copie modifiable de l&#x27;état&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;L&#x27;UI et le ViewModel modifient librement le même état mutable&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Les données circulent uniquement de l&#x27;UI vers la base de données&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;L&#x27;état descend du ViewModel vers l&#x27;UI et les événements remontent de l&#x27;UI vers le ViewModel&quot;,&quot;weight&quot;:100}]"
  feedback=""
/>

---

# QCM 2 — Question 11

<QuizQuestion
  quiz-id="qcm2"
  :question-index="11"
  :total-questions="45"
  :slide-page="12"
  id="VM_Q11_ssot_stateflow"
  category="ViewModel et flux"
  type="single"
  :is-html="true"
  prompt="Dans un ViewModel on trouve :&lt;br&gt;&lt;code&gt;private val _uiState = MutableStateFlow(UiState())&lt;/code&gt;&lt;br&gt;&lt;code&gt;val uiState: StateFlow&amp;lt;UiState&amp;gt; = _uiState.asStateFlow()&lt;/code&gt;&lt;br&gt;Pourquoi cette double déclaration ?"
  options-json="[{&quot;text&quot;:&quot;Parce qu&#x27;un MutableStateFlow ne peut pas être lu par un composable&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Pour permettre à l&#x27;UI de modifier l&#x27;état sans passer par le ViewModel&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Pour exposer à l&#x27;UI un état en lecture seule, seul le ViewModel pouvant le modifier (source unique de vérité)&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Pour doubler les performances en ayant deux copies de l&#x27;état&quot;,&quot;weight&quot;:0}]"
  feedback="SSOT : le propriétaire des données expose un type immuable et propose des fonctions pour le modifier."
/>

---

# QCM 2 — Question 12

<QuizQuestion
  quiz-id="qcm2"
  :question-index="12"
  :total-questions="45"
  :slide-page="13"
  id="VM_Q12_viewModelScope"
  category="ViewModel et flux"
  type="single"
  :is-html="true"
  prompt="Pourquoi lance-t-on les traitements longs d'un ViewModel avec &lt;code&gt;viewModelScope.launch { ... }&lt;/code&gt; ?"
  options-json="[{&quot;text&quot;:&quot;Pour que la coroutine continue de s&#x27;exécuter après la fermeture de l&#x27;application&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Pour exécuter le code de façon synchrone sur le thread principal&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Les coroutines sont liées au cycle de vie du ViewModel et sont automatiquement annulées lorsqu&#x27;il est détruit, sans bloquer le thread UI&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Parce que viewModelScope crée un nouveau thread système pour chaque appel&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 2 — Question 13

<QuizQuestion
  quiz-id="qcm2"
  :question-index="13"
  :total-questions="45"
  :slide-page="14"
  id="VM_Q13_flow_vs_suspend"
  category="ViewModel et flux"
  type="single"
  :is-html="false"
  prompt="Quelle est la différence essentielle entre un Flow et une fonction suspend ?"
  options-json="[{&quot;text&quot;:&quot;Une fonction suspend peut émettre plusieurs valeurs, un Flow une seule&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Un Flow peut émettre plusieurs valeurs de manière séquentielle, une fonction suspend ne renvoie qu&#x27;une seule valeur&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Il n&#x27;y a aucune différence, ce sont deux noms pour le même concept&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Un Flow est toujours exécuté sur le thread UI, une fonction suspend jamais&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 2 — Question 14

<QuizQuestion
  quiz-id="qcm2"
  :question-index="14"
  :total-questions="45"
  :slide-page="15"
  id="VM_Q14_flow_builder"
  category="ViewModel et flux"
  type="single"
  :is-html="true"
  prompt="Dans le code suivant, quel est le rôle de &lt;code&gt;emit&lt;/code&gt; ?&lt;br&gt;&lt;code&gt;val ticks: Flow&amp;lt;Int&amp;gt; = flow { for (i in 1..3) { delay(1000); emit(i) } }&lt;/code&gt;"
  options-json="[{&quot;text&quot;:&quot;Terminer immédiatement le flux&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Collecter les valeurs du flux et les afficher&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Filtrer les valeurs paires du flux&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Émettre une valeur dans le flux, à destination du consommateur&quot;,&quot;weight&quot;:100}]"
  feedback=""
/>

---

# QCM 2 — Question 15

<QuizQuestion
  quiz-id="qcm2"
  :question-index="15"
  :total-questions="45"
  :slide-page="16"
  id="VM_Q15_collect"
  category="ViewModel et flux"
  type="multiple"
  :is-html="true"
  prompt="Parmi les affirmations suivantes sur la consommation d'un flux, lesquelles sont vraies ?"
  options-json="[{&quot;text&quot;:&quot;&lt;code&gt;collect&lt;/code&gt; est une fonction suspendue, elle doit donc être appelée dans une coroutine&quot;,&quot;weight&quot;:33.33333},{&quot;text&quot;:&quot;Appliquer &lt;code&gt;map&lt;/code&gt; sur un flux déclenche immédiatement la lecture de toutes ses valeurs&quot;,&quot;weight&quot;:-50},{&quot;text&quot;:&quot;&lt;code&gt;collect&lt;/code&gt; peut être appelé directement depuis n'importe quelle fonction non suspendue&quot;,&quot;weight&quot;:-50},{&quot;text&quot;:&quot;Des opérateurs intermédiaires comme &lt;code&gt;map&lt;/code&gt; ou &lt;code&gt;filter&lt;/code&gt; transforment le flux sans le consommer&quot;,&quot;weight&quot;:33.33333},{&quot;text&quot;:&quot;Dans un composable, &lt;code&gt;collectAsStateWithLifecycle()&lt;/code&gt; (ou &lt;code&gt;collectAsState()&lt;/code&gt;) convertit un StateFlow en State observé par Compose&quot;,&quot;weight&quot;:33.33333}]"
  feedback=""
/>

---

# QCM 2 — Question 16

<QuizQuestion
  quiz-id="qcm2"
  :question-index="16"
  :total-questions="45"
  :slide-page="17"
  id="Room_Q16_definition"
  category="Room"
  type="single"
  :is-html="false"
  prompt="Qu'est-ce que Room ?"
  options-json="[{&quot;text&quot;:&quot;Une bibliothèque Jetpack de persistance qui fournit une couche d&#x27;abstraction au-dessus de SQLite, avec vérification des requêtes SQL à la compilation&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Un framework HTTP de JetBrains pour appeler des API REST&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Une base de données NoSQL hébergée dans le cloud par Google&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Une bibliothèque SQL côté serveur conçue pour Ktor&quot;,&quot;weight&quot;:0}]"
  feedback="Côté serveur (Ktor) on utilisera plutôt Exposed ; côté client Android on préfère Room."
/>

---

# QCM 2 — Question 17

<QuizQuestion
  quiz-id="qcm2"
  :question-index="17"
  :total-questions="45"
  :slide-page="18"
  id="Room_Q17_annotations"
  category="Room"
  type="matching"
  :is-html="false"
  prompt="Associez chaque annotation Room à son rôle."
  options-json="{&quot;pairs&quot;:[{&quot;left&quot;:&quot;@Entity&quot;,&quot;right&quot;:&quot;Classe représentant une table de la base&quot;},{&quot;left&quot;:&quot;@Dao&quot;,&quot;right&quot;:&quot;Interface déclarant les méthodes d'accès aux données&quot;},{&quot;left&quot;:&quot;@Database&quot;,&quot;right&quot;:&quot;Classe abstraite servant de point d'entrée et listant les entités&quot;},{&quot;left&quot;:&quot;@Query&quot;,&quot;right&quot;:&quot;Méthode associée à une requête SQL vérifiée à la compilation&quot;}],&quot;rightChoices&quot;:[&quot;Interface déclarant les méthodes d'accès aux données&quot;,&quot;Méthode associée à une requête SQL vérifiée à la compilation&quot;,&quot;Classe abstraite servant de point d'entrée et listant les entités&quot;,&quot;Classe représentant une table de la base&quot;]}"
  feedback=""
/>

---

# QCM 2 — Question 18

<QuizQuestion
  quiz-id="qcm2"
  :question-index="18"
  :total-questions="45"
  :slide-page="19"
  id="Room_Q18_dao_flow"
  category="Room"
  type="single"
  :is-html="true"
  prompt="Un DAO déclare :&lt;br&gt;&lt;code&gt;@Query(&quot;SELECT * FROM pizza&quot;)&lt;/code&gt;&lt;br&gt;&lt;code&gt;fun getAll(): Flow&amp;lt;List&amp;lt;Pizza&amp;gt;&amp;gt;&lt;/code&gt;&lt;br&gt;Quel est l'intérêt de renvoyer un Flow ?"
  options-json="[{&quot;text&quot;:&quot;Le Flow transforme la requête SQL en appel HTTP&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;La requête n&#x27;est exécutée qu&#x27;une seule fois, au démarrage de l&#x27;application&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Room émet automatiquement une nouvelle liste à chaque modification de la table, et l&#x27;UI se met à jour de façon réactive&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Le Flow permet d&#x27;exécuter la requête sur le thread UI sans risque&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 2 — Question 19

<QuizQuestion
  quiz-id="qcm2"
  :question-index="19"
  :total-questions="45"
  :slide-page="20"
  id="Room_Q19_suspend"
  category="Room"
  type="single"
  :is-html="true"
  prompt="Pourquoi déclare-t-on typiquement &lt;code&gt;@Insert suspend fun insert(pizza: Pizza)&lt;/code&gt; avec le mot-clé &lt;code&gt;suspend&lt;/code&gt; ?"
  options-json="[{&quot;text&quot;:&quot;Pour que l&#x27;accès à la base ne bloque pas le thread principal et soit appelé depuis une coroutine&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Pour que l&#x27;insertion soit annulée automatiquement si elle échoue&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Parce que Room interdit toute fonction non suspendue dans un DAO&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Pour que l&#x27;insertion soit exécutée à la compilation&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 2 — Question 20

<QuizQuestion
  quiz-id="qcm2"
  :question-index="20"
  :total-questions="45"
  :slide-page="21"
  id="Room_Q20_architecture"
  category="Room"
  type="single"
  :is-html="false"
  prompt="Dans l'architecture recommandée, où se place l'accès à la base Room ?"
  options-json="[{&quot;text&quot;:&quot;Directement dans les fonctions composables qui affichent les données&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Dans la couche de données, comme source de données utilisée par un repository&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Dans le thème Material de l&#x27;application&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Dans l&#x27;activité principale, dans la méthode onCreate()&quot;,&quot;weight&quot;:0}]"
  feedback="Le repository abstrait les sources de données (BD locale, API distante, cache) et sert de source unique de vérité."
/>

---

# QCM 2 — Question 21

<QuizQuestion
  quiz-id="qcm2"
  :question-index="21"
  :total-questions="45"
  :slide-page="22"
  id="Ktor_Q21_caracteristiques"
  category="Ktor"
  type="multiple"
  :is-html="false"
  prompt="Parmi les affirmations suivantes sur Ktor, lesquelles sont vraies ?"
  options-json="[{&quot;text&quot;:&quot;Il est open source et multiplateforme&quot;,&quot;weight&quot;:33.33333},{&quot;text&quot;:&quot;Il ne fonctionne que côté serveur&quot;,&quot;weight&quot;:-50},{&quot;text&quot;:&quot;C'est un framework JetBrains pour construire des applications asynchrones côté client et côté serveur&quot;,&quot;weight&quot;:33.33333},{&quot;text&quot;:&quot;Il repose sur des threads bloquants plutôt que sur des coroutines&quot;,&quot;weight&quot;:-50},{&quot;text&quot;:&quot;Il est basé sur les coroutines Kotlin&quot;,&quot;weight&quot;:33.33333}]"
  feedback=""
/>

---

# QCM 2 — Question 22

<QuizQuestion
  quiz-id="qcm2"
  :question-index="22"
  :total-questions="45"
  :slide-page="23"
  id="Ktor_Q22_httpclient"
  category="Ktor"
  type="single"
  :is-html="true"
  prompt="Avec Ktor côté client, &lt;code&gt;client.get(url)&lt;/code&gt; est une fonction &lt;code&gt;suspend&lt;/code&gt;. Qu'en déduit-on ?"
  options-json="[{&quot;text&quot;:&quot;Elle peut être appelée directement dans le corps d&#x27;une fonction composable&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Elle ne peut être utilisée que dans un serveur Ktor&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Elle bloque le thread principal jusqu&#x27;à la réception de la réponse&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Elle doit être appelée depuis une coroutine (par exemple dans viewModelScope ou dans un repository suspendu)&quot;,&quot;weight&quot;:100}]"
  feedback=""
/>

---

# QCM 2 — Question 23

<QuizQuestion
  quiz-id="qcm2"
  :question-index="23"
  :total-questions="45"
  :slide-page="24"
  id="Ktor_Q23_content_negotiation"
  category="Ktor"
  type="single"
  :is-html="true"
  prompt="À quoi sert la configuration suivante d'un &lt;code&gt;HttpClient&lt;/code&gt; Ktor ?&lt;br&gt;&lt;code&gt;install(ContentNegotiation) { json() }&lt;/code&gt;"
  options-json="[{&quot;text&quot;:&quot;Journaliser (logger) toutes les requêtes HTTP&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Installer le plugin de sérialisation JSON pour convertir automatiquement les réponses en objets Kotlin (par exemple avec body())&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Activer l&#x27;authentification par jeton JWT&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Démarrer un serveur HTTP local sur le port 8080&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 2 — Question 24

<QuizQuestion
  quiz-id="qcm2"
  :question-index="24"
  :total-questions="45"
  :slide-page="25"
  id="Ktor_Q24_architecture"
  category="Ktor"
  type="single"
  :is-html="false"
  prompt="Dans une application Android bien architecturée, où doivent se trouver les appels réseau Ktor ?"
  options-json="[{&quot;text&quot;:&quot;Dans le fichier libs.versions.toml&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Dans le NavDisplay, à chaque changement d&#x27;écran&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Dans les composables, au moment de la recomposition&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Dans la couche de données (data source distante appelée par un repository)&quot;,&quot;weight&quot;:100}]"
  feedback=""
/>

---

# QCM 2 — Question 25

<QuizQuestion
  quiz-id="qcm2"
  :question-index="25"
  :total-questions="45"
  :slide-page="26"
  id="Ktor_Q25_serveur"
  category="Ktor"
  type="truefalse"
  :is-html="false"
  prompt="Ktor côté serveur permet notamment de mettre en place une API RESTful, de créer un site web ou une application WebSocket."
  options-json="[{&quot;text&quot;:&quot;Vrai&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Faux&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 2 — Question 26

<QuizQuestion
  quiz-id="qcm2"
  :question-index="26"
  :total-questions="45"
  :slide-page="27"
  id="Nav3_Q26_backstack"
  category="Navigation 3"
  type="single"
  :is-html="false"
  prompt="Avec Navigation 3, comment provoque-t-on la navigation vers un nouvel écran ?"
  options-json="[{&quot;text&quot;:&quot;En ajoutant une clé représentant la destination dans le back stack, ce qui entraîne la recomposition de NavDisplay&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;En démarrant une nouvelle Activity pour chaque écran&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;En appelant navController.navigate(\&quot;route/uri\&quot;) avec une chaîne de caractères&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;En modifiant directement le contenu affiché par setContent&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 2 — Question 27

<QuizQuestion
  quiz-id="qcm2"
  :question-index="27"
  :total-questions="45"
  :slide-page="28"
  id="Nav3_Q27_navdisplay"
  category="Navigation 3"
  type="single"
  :is-html="false"
  prompt="Quel est le rôle de NavDisplay dans Navigation 3 ?"
  options-json="[{&quot;text&quot;:&quot;C&#x27;est la fonction composable qui observe le back stack (liste de clés) et affiche le contenu de l&#x27;entrée correspondante&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;C&#x27;est le plugin Gradle qui génère le graphe de navigation&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;C&#x27;est un composant Material qui affiche une barre de navigation en bas de l&#x27;écran&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;C&#x27;est une classe qui stocke l&#x27;historique sous forme d&#x27;URI&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 2 — Question 28

<QuizQuestion
  quiz-id="qcm2"
  :question-index="28"
  :total-questions="45"
  :slide-page="29"
  id="Nav3_Q28_entryprovider"
  category="Navigation 3"
  type="single"
  :is-html="true"
  prompt="Dans Navigation 3, quel est le rôle de &lt;code&gt;entryProvider&lt;/code&gt; (avec ses appels &lt;code&gt;entry&amp;lt;Detail&amp;gt; { key -&gt; ... }&lt;/code&gt;) ?"
  options-json="[{&quot;text&quot;:&quot;Supprimer la dernière destination du back stack&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Définir les animations de transition entre les écrans uniquement&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Associer chaque type de clé à une NavEntry contenant le composable à afficher pour cette destination&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Ajouter une clé au back stack pour naviguer&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 2 — Question 29

<QuizQuestion
  quiz-id="qcm2"
  :question-index="29"
  :total-questions="45"
  :slide-page="30"
  id="Nav3_Q29_retour"
  category="Navigation 3"
  type="single"
  :is-html="true"
  prompt="Dans &lt;code&gt;NavDisplay(backStack = backStack, onBack = { ... }, entryProvider = ...)&lt;/code&gt;, quel code placer dans &lt;code&gt;onBack&lt;/code&gt; pour revenir à l'écran précédent ?"
  options-json="[{&quot;text&quot;:&quot;backStack.clear()&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;backStack.removeLastOrNull()&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;navController.popBackStack(\&quot;home\&quot;)&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;backStack.add(Home)&quot;,&quot;weight&quot;:0}]"
  feedback="Le développeur possède le back stack : enlever la dernière clé provoque la recomposition et le retour à l'écran précédent."
/>

---

# QCM 2 — Question 30

<QuizQuestion
  quiz-id="qcm2"
  :question-index="30"
  :total-questions="45"
  :slide-page="31"
  id="Nav3_Q30_routes_typees"
  category="Navigation 3"
  type="single"
  :is-html="true"
  prompt="Pourquoi représente-t-on les destinations par des objets ou classes &lt;code&gt;@Serializable&lt;/code&gt; (par ex. &lt;code&gt;data class Detail(val id: Int)&lt;/code&gt;) plutôt que par des chaînes de type URI ?"
  options-json="[{&quot;text&quot;:&quot;Parce que les chaînes de caractères sont interdites en Kotlin&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Les routes sont typées : les paramètres sont des attributs vérifiés à la compilation, ce qui évite les textes en dur et les erreurs d&#x27;analyse d&#x27;URI&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Pour pouvoir envoyer les routes au serveur Ktor&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Pour que les écrans soient automatiquement sauvegardés dans la base Room&quot;,&quot;weight&quot;:0}]"
  feedback=""
/>

---

# QCM 2 — Question 31

<QuizQuestion
  quiz-id="qcm2"
  :question-index="31"
  :total-questions="45"
  :slide-page="32"
  id="Gradle_Q31_kotlin_dsl"
  category="Gradle"
  type="single"
  :is-html="true"
  prompt="Quel est l'avantage principal de &lt;code&gt;build.gradle.kts&lt;/code&gt; (Kotlin DSL) par rapport à l'ancien format XML de Maven ?"
  options-json="[{&quot;text&quot;:&quot;Il supprime complètement le besoin de dépendances externes&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Il est plus lisible, concis, typé et offre l&#x27;auto-complétion dans l&#x27;IDE&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Il compile directement le code Kotlin en binaire iOS&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Il remplace la base de données Room&quot;,&quot;weight&quot;:0}]"
  feedback="Le Kotlin DSL rend la configuration de build plus lisible, vérifiée par le compilateur et assistée par l'IDE."
/>

---

# QCM 2 — Question 32

<QuizQuestion
  quiz-id="qcm2"
  :question-index="32"
  :total-questions="45"
  :slide-page="33"
  id="Gradle_Q32_version_catalog"
  category="Gradle"
  type="single"
  :is-html="true"
  prompt="Quel est le rôle du fichier &lt;code&gt;gradle/libs.versions.toml&lt;/code&gt; ?"
  options-json="[{&quot;text&quot;:&quot;Déclarer les écrans de l&#x27;application Compose&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Stocker les clés d&#x27;API secrètes en clair&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Définir les tables SQLite de Room&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Centraliser les versions, bibliothèques et plugins du projet (catalogue de versions)&quot;,&quot;weight&quot;:100}]"
  feedback="Le catalogue de versions (.toml) centralise et partage proprement les versions et dépendances entre tous les modules."
/>

---

# QCM 2 — Question 33

<QuizQuestion
  quiz-id="qcm2"
  :question-index="33"
  :total-questions="45"
  :slide-page="34"
  id="Gradle_Q33_wrapper"
  category="Gradle"
  type="single"
  :is-html="true"
  prompt="À quoi sert le Gradle Wrapper (&lt;code&gt;./gradlew&lt;/code&gt;) ?"
  options-json="[{&quot;text&quot;:&quot;Télécharger et exécuter la version exacte de Gradle prévue par le projet sans installation préalable&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Générer automatiquement les icônes Material 3&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Remplacer le compilateur Kotlin par javac&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Déployer l&#x27;application directement sur le Play Store&quot;,&quot;weight&quot;:0}]"
  feedback="gradlew garantit que toute l'équipe et la CI utilisent exactement la même version de Gradle."
/>

---

# QCM 2 — Question 34

<QuizQuestion
  quiz-id="qcm2"
  :question-index="34"
  :total-questions="45"
  :slide-page="35"
  id="Activite_Q34_single_activity"
  category="Activité"
  type="single"
  :is-html="true"
  prompt="Que caractérise l'architecture &lt;b&gt;Single-Activity&lt;/b&gt; dans une application Android moderne avec Compose ?"
  options-json="[{&quot;text&quot;:&quot;Chaque écran doit obligatoirement hériter d&#x27;une Activity distincte&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;L&#x27;application n&#x27;a aucune Activity et démarre directement dans un ViewModel&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Une seule ComponentActivity héberge l&#x27;interface via setContent { ... } et la navigation se fait entre Composables&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Les écrans sont écrits en XML et chargés avec setContentView()&quot;,&quot;weight&quot;:0}]"
  feedback="En Android moderne, une seule Activity sert de point d'entrée et héberge le graphe d'écrans Composables."
/>

---

# QCM 2 — Question 35

<QuizQuestion
  quiz-id="qcm2"
  :question-index="35"
  :total-questions="45"
  :slide-page="36"
  id="Activite_Q35_lifecycle"
  category="Activité"
  type="single"
  :is-html="true"
  prompt="Quelle méthode du cycle de vie d'une &lt;code&gt;Activity&lt;/code&gt; est appelée en premier à sa création pour initialiser l'interface ?"
  options-json="[{&quot;text&quot;:&quot;onResume()&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;onCreate()&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;onStart()&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;onDestroy()&quot;,&quot;weight&quot;:0}]"
  feedback="onCreate() est le premier callback appelé lors de la création de l'Activity ; c'est là qu'on appelle setContent { ... }."
/>

---

# QCM 2 — Question 36

<QuizQuestion
  quiz-id="qcm2"
  :question-index="36"
  :total-questions="45"
  :slide-page="37"
  id="Compose_Q36_modifier_role"
  category="Jetpack Compose"
  type="single"
  :is-html="true"
  prompt="Quel est le rôle d'un &lt;code&gt;Modifier&lt;/code&gt; passé en paramètre à un Composable ?"
  options-json="[{&quot;text&quot;:&quot;Remplacer le ViewModel pour stocker les données métier&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Créer une nouvelle coroutine en arrière-plan&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Définir les routes de navigation entre écrans&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Décorer ou configurer le Composable (taille, marges, fond, clics, accessibilité) depuis l&#x27;appelant&quot;,&quot;weight&quot;:100}]"
  feedback="Un Modifier permet à l'appelant de personnaliser l'apparence, la taille, le placement et les interactions d'un Composable."
/>

---

# QCM 2 — Question 37

<QuizQuestion
  quiz-id="qcm2"
  :question-index="37"
  :total-questions="45"
  :slide-page="38"
  id="Material_Q37_material3"
  category="Material 3"
  type="single"
  :is-html="true"
  prompt="Dans Material 3, à quoi servent les rôles de couleurs (&lt;code&gt;primary&lt;/code&gt;, &lt;code&gt;surface&lt;/code&gt;, &lt;code&gt;onSurface&lt;/code&gt;, etc.) ?"
  options-json="[{&quot;text&quot;:&quot;Garantir la cohérence visuelle, le contraste et l&#x27;adaptation automatique aux thèmes clair/sombre et couleurs dynamiques&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Encoder les requêtes HTTP en JSON&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Fixer des couleurs hexadécimales identiques quel que soit le mode sombre&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Configurer les permissions Android dans le Manifest&quot;,&quot;weight&quot;:0}]"
  feedback="Utiliser MaterialTheme.colorScheme évite de coder des couleurs en dur et assure l'adaptation clair/sombre."
/>

---

# QCM 2 — Question 38

<QuizQuestion
  quiz-id="qcm2"
  :question-index="38"
  :total-questions="45"
  :slide-page="39"
  id="VM_Q38_delegation"
  category="ViewModel et flux"
  type="single"
  :is-html="true"
  prompt="Dans &lt;code&gt;val vm: MyViewModel by viewModels()&lt;/code&gt; ou &lt;code&gt;var count by remember { mutableStateOf(0) }&lt;/code&gt;, quel mécanisme Kotlin est utilisé ?"
  options-json="[{&quot;text&quot;:&quot;L&#x27;héritage multiple de classes&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;La sérialisation automatique en JSON&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;La délégation de propriété via le mot-clé by&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;La réflexion Java dynamique uniquement&quot;,&quot;weight&quot;:0}]"
  feedback="Le mot-clé by délègue les getters/setters (getValue / setValue) à un objet délégué."
/>

---

# QCM 2 — Question 39

<QuizQuestion
  quiz-id="qcm2"
  :question-index="39"
  :total-questions="45"
  :slide-page="40"
  id="Arch_Q39_repository_ssot"
  category="Architecture"
  type="single"
  :is-html="false"
  prompt="Dans l'architecture recommandée Android, quel est le rôle du Repository vis-à-vis du principe SSOT (Single Source of Truth) ?"
  options-json="[{&quot;text&quot;:&quot;Dessiner directement les boutons Material 3 à l&#x27;écran&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Centraliser l&#x27;accès aux sources de données (Room, réseau) et exposer une source de vérité unique et fiable&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Remplacer le NavHost pour la navigation&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Exécuter les tests unitaires Kotest en production&quot;,&quot;weight&quot;:0}]"
  feedback="Le Repository isole la couche Données (locale et distante) et expose des données cohérentes au ViewModel."
/>

---

# QCM 2 — Question 40

<QuizQuestion
  quiz-id="qcm2"
  :question-index="40"
  :total-questions="45"
  :slide-page="41"
  id="Nav_Q40_nav2_vs_nav3"
  category="Navigation 3"
  type="single"
  :is-html="true"
  prompt="Quelle est la différence majeure entre Navigation 2 (&lt;code&gt;NavController&lt;/code&gt; / &lt;code&gt;NavHost&lt;/code&gt;) et Navigation 3 ?"
  options-json="[{&quot;text&quot;:&quot;Navigation 2 utilise Compose alors que Navigation 3 n&#x27;est compatible qu&#x27;avec XML&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Navigation 3 interdit le passage d&#x27;arguments entre écrans&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Navigation 2 ne gère pas de back stack&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;En Nav 2 le back stack est encapsulé dans NavController, alors qu&#x27;en Nav 3 il devient un état explicite détenu par l&#x27;app et observé par NavDisplay&quot;,&quot;weight&quot;:100}]"
  feedback="Navigation 3 adopte une approche Compose-first où l'application possède et modifie directement le back stack."
/>

---

# QCM 2 — Question 41

<QuizQuestion
  quiz-id="qcm2"
  :question-index="41"
  :total-questions="45"
  :slide-page="42"
  id="Libs_Q41_koin"
  category="Autres librairies"
  type="single"
  :is-html="false"
  prompt="Quel est le rôle principal de Koin dans un projet Kotlin / Android ?"
  options-json="[{&quot;text&quot;:&quot;Framework d&#x27;injection de dépendances léger, Kotlin-first et sans génération de code&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Bibliothèque de chargement d&#x27;images distantes&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Moteur de base de données SQLite embarqué&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Serveur web HTTP concurrent&quot;,&quot;weight&quot;:0}]"
  feedback="Koin déclare des modules (single, factory, viewModel) en DSL Kotlin et résout les dépendances via inject() / koinViewModel()."
/>

---

# QCM 2 — Question 42

<QuizQuestion
  quiz-id="qcm2"
  :question-index="42"
  :total-questions="45"
  :slide-page="43"
  id="Libs_Q42_coil"
  category="Autres librairies"
  type="single"
  :is-html="true"
  prompt="Que fait le composable &lt;code&gt;AsyncImage&lt;/code&gt; de la bibliothèque COIL ?"
  options-json="[{&quot;text&quot;:&quot;Il compresse des vidéos en MP4 sur le thread principal&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Il remplace LazyColumn pour afficher des listes de texte&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Il charge et affiche une image de façon asynchrone via les coroutines avec gestion du cache&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Il génère des icônes vectorielles à la compilation&quot;,&quot;weight&quot;:0}]"
  feedback="COIL (Coroutine Image Loader) charge les images sans bloquer l'UI et gère automatiquement le cache mémoire/disque."
/>

---

# QCM 2 — Question 43

<QuizQuestion
  quiz-id="qcm2"
  :question-index="43"
  :total-questions="45"
  :slide-page="44"
  id="Libs_Q43_exposed"
  category="Autres librairies"
  type="single"
  :is-html="false"
  prompt="Dans quel contexte utilise-t-on généralement Exposed plutôt que Room ?"
  options-json="[{&quot;text&quot;:&quot;Pour gérer la navigation entre Composables sur Android&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Côté serveur (par ex. avec Ktor) comme DSL/ORM SQL Kotlin&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Pour dessiner des graphiques Material 3 sur smartphone&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Pour remplacer le Gradle Wrapper&quot;,&quot;weight&quot;:0}]"
  feedback="Exposed est une librairie SQL JetBrains orientée serveur (Ktor), tandis que Room est privilégiée côté client Android."
/>

---

# QCM 2 — Question 44

<QuizQuestion
  quiz-id="qcm2"
  :question-index="44"
  :total-questions="45"
  :slide-page="45"
  id="Libs_Q44_kotest"
  category="Autres librairies"
  type="single"
  :is-html="true"
  prompt="À quoi sert la bibliothèque &lt;code&gt;Kotest&lt;/code&gt; (&lt;code&gt;FunSpec&lt;/code&gt;, &lt;code&gt;shouldBe&lt;/code&gt;, ...) ?"
  options-json="[{&quot;text&quot;:&quot;Déployer un serveur REST Ktor&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Injecter des dépendances dans un ViewModel&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Collecter des logs multiplateformes&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Écrire des tests Kotlin expressifs avec une riche bibliothèque d&#x27;assertions, compatible KMP&quot;,&quot;weight&quot;:100}]"
  feedback="Kotest est un framework de test multiplateforme pour Kotlin avec DSL (FunSpec) et assertions (shouldBe)."
/>

---

# QCM 2 — Question 45

<QuizQuestion
  quiz-id="qcm2"
  :question-index="45"
  :total-questions="45"
  :slide-page="46"
  id="Libs_Q45_kermit"
  category="Autres librairies"
  type="single"
  :is-html="false"
  prompt="Quel est le rôle de Kermit dans l'écosystème Kotlin / KMP ?"
  options-json="[{&quot;text&quot;:&quot;Bibliothèque de logging KMP reposant sur Logger, LogWriter et Severity&quot;,&quot;weight&quot;:100},{&quot;text&quot;:&quot;Compilateur natif LLVM pour iOS&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Outil de génération de thèmes Material Kolor&quot;,&quot;weight&quot;:0},{&quot;text&quot;:&quot;Plugin Gradle pour sérialiser les routes Navigation 3&quot;,&quot;weight&quot;:0}]"
  feedback="Kermit fournit un logging structuré et multiplateforme avec Logger, LogWriter et Severity."
/>

---

# Bilan & Note finale

<QuizSummary
  quiz-id="qcm2"
  :total-questions="45"
  questions-meta-json="[{&quot;index&quot;:1,&quot;id&quot;:&quot;Compose_Q01_declaratif&quot;,&quot;category&quot;:&quot;Jetpack Compose&quot;,&quot;slidePage&quot;:2},{&quot;index&quot;:2,&quot;id&quot;:&quot;Compose_Q02_composable&quot;,&quot;category&quot;:&quot;Jetpack Compose&quot;,&quot;slidePage&quot;:3},{&quot;index&quot;:3,&quot;id&quot;:&quot;Compose_Q03_recomposition&quot;,&quot;category&quot;:&quot;Jetpack Compose&quot;,&quot;slidePage&quot;:4},{&quot;index&quot;:4,&quot;id&quot;:&quot;Compose_Q04_variable_locale&quot;,&quot;category&quot;:&quot;Jetpack Compose&quot;,&quot;slidePage&quot;:5},{&quot;index&quot;:5,&quot;id&quot;:&quot;Compose_Q05_remember&quot;,&quot;category&quot;:&quot;Jetpack Compose&quot;,&quot;slidePage&quot;:6},{&quot;index&quot;:6,&quot;id&quot;:&quot;Compose_Q06_state_hoisting&quot;,&quot;category&quot;:&quot;Jetpack Compose&quot;,&quot;slidePage&quot;:7},{&quot;index&quot;:7,&quot;id&quot;:&quot;Compose_Q07_modifier_ordre&quot;,&quot;category&quot;:&quot;Jetpack Compose&quot;,&quot;slidePage&quot;:8},{&quot;index&quot;:8,&quot;id&quot;:&quot;Compose_Q08_conteneurs&quot;,&quot;category&quot;:&quot;Jetpack Compose&quot;,&quot;slidePage&quot;:9},{&quot;index&quot;:9,&quot;id&quot;:&quot;VM_Q09_role&quot;,&quot;category&quot;:&quot;ViewModel et flux&quot;,&quot;slidePage&quot;:10},{&quot;index&quot;:10,&quot;id&quot;:&quot;VM_Q10_udf&quot;,&quot;category&quot;:&quot;ViewModel et flux&quot;,&quot;slidePage&quot;:11},{&quot;index&quot;:11,&quot;id&quot;:&quot;VM_Q11_ssot_stateflow&quot;,&quot;category&quot;:&quot;ViewModel et flux&quot;,&quot;slidePage&quot;:12},{&quot;index&quot;:12,&quot;id&quot;:&quot;VM_Q12_viewModelScope&quot;,&quot;category&quot;:&quot;ViewModel et flux&quot;,&quot;slidePage&quot;:13},{&quot;index&quot;:13,&quot;id&quot;:&quot;VM_Q13_flow_vs_suspend&quot;,&quot;category&quot;:&quot;ViewModel et flux&quot;,&quot;slidePage&quot;:14},{&quot;index&quot;:14,&quot;id&quot;:&quot;VM_Q14_flow_builder&quot;,&quot;category&quot;:&quot;ViewModel et flux&quot;,&quot;slidePage&quot;:15},{&quot;index&quot;:15,&quot;id&quot;:&quot;VM_Q15_collect&quot;,&quot;category&quot;:&quot;ViewModel et flux&quot;,&quot;slidePage&quot;:16},{&quot;index&quot;:16,&quot;id&quot;:&quot;Room_Q16_definition&quot;,&quot;category&quot;:&quot;Room&quot;,&quot;slidePage&quot;:17},{&quot;index&quot;:17,&quot;id&quot;:&quot;Room_Q17_annotations&quot;,&quot;category&quot;:&quot;Room&quot;,&quot;slidePage&quot;:18},{&quot;index&quot;:18,&quot;id&quot;:&quot;Room_Q18_dao_flow&quot;,&quot;category&quot;:&quot;Room&quot;,&quot;slidePage&quot;:19},{&quot;index&quot;:19,&quot;id&quot;:&quot;Room_Q19_suspend&quot;,&quot;category&quot;:&quot;Room&quot;,&quot;slidePage&quot;:20},{&quot;index&quot;:20,&quot;id&quot;:&quot;Room_Q20_architecture&quot;,&quot;category&quot;:&quot;Room&quot;,&quot;slidePage&quot;:21},{&quot;index&quot;:21,&quot;id&quot;:&quot;Ktor_Q21_caracteristiques&quot;,&quot;category&quot;:&quot;Ktor&quot;,&quot;slidePage&quot;:22},{&quot;index&quot;:22,&quot;id&quot;:&quot;Ktor_Q22_httpclient&quot;,&quot;category&quot;:&quot;Ktor&quot;,&quot;slidePage&quot;:23},{&quot;index&quot;:23,&quot;id&quot;:&quot;Ktor_Q23_content_negotiation&quot;,&quot;category&quot;:&quot;Ktor&quot;,&quot;slidePage&quot;:24},{&quot;index&quot;:24,&quot;id&quot;:&quot;Ktor_Q24_architecture&quot;,&quot;category&quot;:&quot;Ktor&quot;,&quot;slidePage&quot;:25},{&quot;index&quot;:25,&quot;id&quot;:&quot;Ktor_Q25_serveur&quot;,&quot;category&quot;:&quot;Ktor&quot;,&quot;slidePage&quot;:26},{&quot;index&quot;:26,&quot;id&quot;:&quot;Nav3_Q26_backstack&quot;,&quot;category&quot;:&quot;Navigation 3&quot;,&quot;slidePage&quot;:27},{&quot;index&quot;:27,&quot;id&quot;:&quot;Nav3_Q27_navdisplay&quot;,&quot;category&quot;:&quot;Navigation 3&quot;,&quot;slidePage&quot;:28},{&quot;index&quot;:28,&quot;id&quot;:&quot;Nav3_Q28_entryprovider&quot;,&quot;category&quot;:&quot;Navigation 3&quot;,&quot;slidePage&quot;:29},{&quot;index&quot;:29,&quot;id&quot;:&quot;Nav3_Q29_retour&quot;,&quot;category&quot;:&quot;Navigation 3&quot;,&quot;slidePage&quot;:30},{&quot;index&quot;:30,&quot;id&quot;:&quot;Nav3_Q30_routes_typees&quot;,&quot;category&quot;:&quot;Navigation 3&quot;,&quot;slidePage&quot;:31},{&quot;index&quot;:31,&quot;id&quot;:&quot;Gradle_Q31_kotlin_dsl&quot;,&quot;category&quot;:&quot;Gradle&quot;,&quot;slidePage&quot;:32},{&quot;index&quot;:32,&quot;id&quot;:&quot;Gradle_Q32_version_catalog&quot;,&quot;category&quot;:&quot;Gradle&quot;,&quot;slidePage&quot;:33},{&quot;index&quot;:33,&quot;id&quot;:&quot;Gradle_Q33_wrapper&quot;,&quot;category&quot;:&quot;Gradle&quot;,&quot;slidePage&quot;:34},{&quot;index&quot;:34,&quot;id&quot;:&quot;Activite_Q34_single_activity&quot;,&quot;category&quot;:&quot;Activité&quot;,&quot;slidePage&quot;:35},{&quot;index&quot;:35,&quot;id&quot;:&quot;Activite_Q35_lifecycle&quot;,&quot;category&quot;:&quot;Activité&quot;,&quot;slidePage&quot;:36},{&quot;index&quot;:36,&quot;id&quot;:&quot;Compose_Q36_modifier_role&quot;,&quot;category&quot;:&quot;Jetpack Compose&quot;,&quot;slidePage&quot;:37},{&quot;index&quot;:37,&quot;id&quot;:&quot;Material_Q37_material3&quot;,&quot;category&quot;:&quot;Material 3&quot;,&quot;slidePage&quot;:38},{&quot;index&quot;:38,&quot;id&quot;:&quot;VM_Q38_delegation&quot;,&quot;category&quot;:&quot;ViewModel et flux&quot;,&quot;slidePage&quot;:39},{&quot;index&quot;:39,&quot;id&quot;:&quot;Arch_Q39_repository_ssot&quot;,&quot;category&quot;:&quot;Architecture&quot;,&quot;slidePage&quot;:40},{&quot;index&quot;:40,&quot;id&quot;:&quot;Nav_Q40_nav2_vs_nav3&quot;,&quot;category&quot;:&quot;Navigation 3&quot;,&quot;slidePage&quot;:41},{&quot;index&quot;:41,&quot;id&quot;:&quot;Libs_Q41_koin&quot;,&quot;category&quot;:&quot;Autres librairies&quot;,&quot;slidePage&quot;:42},{&quot;index&quot;:42,&quot;id&quot;:&quot;Libs_Q42_coil&quot;,&quot;category&quot;:&quot;Autres librairies&quot;,&quot;slidePage&quot;:43},{&quot;index&quot;:43,&quot;id&quot;:&quot;Libs_Q43_exposed&quot;,&quot;category&quot;:&quot;Autres librairies&quot;,&quot;slidePage&quot;:44},{&quot;index&quot;:44,&quot;id&quot;:&quot;Libs_Q44_kotest&quot;,&quot;category&quot;:&quot;Autres librairies&quot;,&quot;slidePage&quot;:45},{&quot;index&quot;:45,&quot;id&quot;:&quot;Libs_Q45_kermit&quot;,&quot;category&quot;:&quot;Autres librairies&quot;,&quot;slidePage&quot;:46}]"
/>
