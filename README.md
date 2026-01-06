# 🇫🇷 Détection de propos haineux en français  
## Hate Speech Detection using Hybrid and Deep Learning Approaches

## 📌 Description
Ce projet vise à développer et comparer plusieurs approches de **détection automatique de propos haineux en français**, en s’appuyant sur le dataset **French Hate Speech Superset**.  
Il couvre l’évolution complète de l’état de l’art, depuis les approches basées sur des règles jusqu’aux modèles **transformers** et **hybrides multi-signaux**.

L’objectif est de construire un système **robuste, équitable et performant**, tout en analysant les biais et les limites éthiques.

---

## 🧠 Approches implémentées

### A — Approches basées sur règles et lexiques
- Listes de mots haineux
- Règles simples (regex, comptage)
- Modèle interprétable mais peu robuste

### B — Approches classiques (TF-IDF + Machine Learning)
- TF-IDF (n-grammes)
- Classificateurs : Logistic Regression, SVM
- Bonne baseline sur petits datasets

### C — Embeddings statiques + réseaux neuronaux
- Word2Vec / GloVe
- CNN / LSTM
- Capture du contexte local et global

### D — Transformeurs contextualisés
- CamemBERT (français)


---

## 🗂️ Dataset

### French Hate Speech Superset
- Langue : Français
- Tâche : classification binaire (haineux / non-haineux)
- Source : Hugging Face (dataset sous accès contrôlé)
