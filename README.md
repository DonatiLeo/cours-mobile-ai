# Programmation Mobile et IA — Site GitHub Pages

Portail regroupant les quatre supports de cours **Slidev** du module *Programmation Mobile et IA* (M2 MIAGE — Université Côte d'Azur / DS4H — Leo Donati) :

| Chapitre | Dossier | Contenu |
| :--- | :--- | :--- |
| CM 0 | `CM0/` | Présentation du Cours |
| CM 1 | `CM1/` | Le Langage Kotlin |
| CM 2 | `CM2/` | Android Moderne |
| CM 3 | `CM3/` | Kotlin et IA |
| CM 4 | `CM4/` | Kotlin Multiplatform |
| QCM 1 | `QCM1/` | Auto-évaluation CM 1 (30 questions, noté / 20) |
| QCM 2 | `QCM2/` | Auto-évaluation CM 2 (30 questions, noté / 20) |
| QCM 3 | `QCM3/` | Auto-évaluation CM 3 (30 questions, noté / 20) |

Site publié : **<https://donatileo.github.io/cours-mobile-ai/>**

> Les notes présentateur ne sont **pas** publiées : elles sont retirées des `slides.md` lors de la synchronisation et la compilation utilise `--without-notes`.

---

## Organisation

```
site-github-pages/
├── portal/                 # Page d'accueil (index.html + logos)
├── CM1/ CM2/ CM3/          # Copies publiques des présentations (sans notes)
├── scripts/sync.mjs        # Copie ../CM1, ../CM2, ../CM3 → ici (retire les notes)
├── scripts/build.mjs       # Compile le portail + les 3 présentations dans dist/
└── .github/workflows/deploy.yml   # Déploiement automatique GitHub Pages
```

Les sources de travail (avec notes) restent dans `../CM1`, `../CM2`, `../CM3` et `../CM4`

---

## Mettre à jour le site après une modification d'un cours (macOS)

```bash
cd "/Users/donati/Library/CloudStorage/OneDrive-UniversitéNiceSophiaAntipolis/Cours/miage/M2 MIAGE/IA2/MobileAI/site-github-pages"

npm run sync          # recopie CM1, CM2, CM3 sans les notes présentateur
git add -A
git commit -m "Mise à jour des supports"
git push              # GitHub Actions recompile et republie automatiquement
```

Le déploiement prend environ 1 à 2 minutes (onglet **Actions** du dépôt).

## Tester le site localement avant de publier

```bash
npm install                                  # première fois seulement
BASE_PATH=/cours-mobile-ai/ npm run build    # génère dist/
```

Ou, pour une prévisualisation à la racine :

```bash
npm run build && npm run preview             # http://localhost:4173
```

## Intégrer dans Google Sites

Dans Google Sites : **Insérer → Intégrer → Par URL**, puis coller l'URL du portail ou d'un chapitre (ex. `https://donatileo.github.io/cours-mobile-ai/CM3/`).
