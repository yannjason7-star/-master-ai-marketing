# 🚀 MASTER AI MARKETING — FEUILLE DE ROUTE & SUIVI DU PROJET

> **Produit privé destiné à :** MASTER DIGITAL STUDIO (Douala, Cameroun & International)  
> **Principe directeur :** Budget initial à 0 €, autonomie de niveau 1 (supervision humaine obligatoire), apprentissage continu et zéro tolérance pour les régressions ou bugs non testés.  
> **Règle absolue :** Ne jamais passer à la phase suivante tant que 100 % des tests de la phase en cours ne sont pas cochés et validés.

---

## 🧭 TABLEAU DE BORD D'AVANCEMENT GLOBAL

- [ ] **PHASE 1 :** Fondations techniques, Dépôt & Base Supabase
- [ ] **PHASE 2 :** Cœur d'intelligence Gemini & Sorties Structurées (Zod)
- [ ] **PHASE 3 :** Système de Mémoire Hybride (Commune & Spécialisée)
- [ ] **PHASE 4 :** Moteur de Création Visuelle à 0 € (IA + Surtitrage pro)
- [ ] **PHASE 5 :** Tableau de Bord de Validation (Interface Humaine Niveau 1)
- [ ] **PHASE 6 :** Intégration Meta Graph API (Publication officielle Facebook)
- [ ] **PHASE 7 :** Veille Concurrentielle & Scraping Léger (Cameroun & Monde)
- [ ] **PHASE 8 :** Moteur d'Auto-Amélioration (Apprentissage par correction)
- [ ] **PHASE 9 :** Automatisation Cron, Niveaux d'Autonomie (2 & 3) & Déploiement

---

## 📌 PHASE 1 — FONDATIONS TECHNIQUES & BASE SUPABASE

### 🎯 Objectif Principal
Mettre en place l'environnement de développement local (Next.js, TypeScript, Tailwind) et connecter la base de données cloud Supabase contenant les 10 tables sécurisées avec le Row Level Security (RLS).

### 🛠️ Outils Gratuits & Dépôts Utiles
- **Next.js 15+ (App Router)** : Framework web fullstack open-source (MIT).
- **Supabase PostgreSQL** : Base de données relationnelle sécurisée (Plan gratuit permanent 500 Mo).
- **Zod & Lucide-React** : Validation de données et icônes SVG légères.

### 📋 Étapes d'exécution
- [x] **Étape 1.1** : Vérifier la présence de Node.js (v20+) et Git sur l'ordinateur.
- [x] **Étape 1.2** : Créer l'application `master-ai-marketing` avec `create-next-app`.
- [x] **Étape 1.3** : Installer les dépendances (`@supabase/supabase-js`, `zod`, `lucide-react`, etc.).
- [x] **Étape 1.4** : Créer le projet gratuit sur supabase.com (Région Europe, mot de passe sécurisé).
- [x] **Étape 1.5** : Configurer les clés dans le fichier local `.env.local` (`NEXT_PUBLIC_SUPABASE_URL`, clés API).
- [x] **Étape 1.6** : Exécuter la migration SQL complète dans le SQL Editor de Supabase (10 tables + politiques RLS).
- [x] **Étape 1.7** : Créer le fichier `src/lib/supabaseServer.ts` pour initialiser le client serveur.
- [x] **Étape 1.8** : Créer le script de test de connexion et exécuter la vérification.

### 🧪 Grille de Tests Obligatoires (Validation Gate 1)
- [x] **Test 1.1** : Le serveur Next.js démarre sans erreur sur `http://localhost:3000`.
- [x] **Test 1.2** : Les 10 tables sont visibles et conformes dans le *Table Editor* de Supabase.
- [x] **Test 1.3** : Un script local lit avec succès la ligne initiale de `app_settings` (`autonomy_level = 1`).
- [x] **Test 1.4** : Le fichier `.gitignore` protège strictement `.env*.local` de tout envoi accidentel sur GitHub.

---

## 📌 PHASE 2 — CŒUR D'INTELLIGENCE GEMINI & FORMATAGE STRUCTURÉ

### 🎯 Objectif Principal
Connecter l'application à l'API Google Gemini (modèle Flash gratuit) et forcer l'IA à produire systématiquement des objets JSON stricts et typés via Zod, sans texte parasite ni bavardage.

### 🛠️ Outils Gratuits & Dépôts Utiles
- **Google AI Studio (Gemini 2.5/1.5 Flash)** : Quota gratuit permanent (15 requêtes/min, 1 500 requêtes/jour).
- **Vercel AI SDK Core (`ai`, `@ai-sdk/google`)** : Orchestration et typage d'appels LLM (`https://sdk.vercel.ai`).
- **Zod Schema Engine** : Verrou de conformité des sorties d'agents.

### 📋 Étapes d'exécution
- [ ] **Étape 2.1** : Obtenir la clé d'API gratuite sur Google AI Studio et l'ajouter à `.env.local`.
- [ ] **Étape 2.2** : Installer `@ai-sdk/google` et configurer le connecteur IA.
- [ ] **Étape 2.3** : Définir les schémas Zod stricts pour chaque livrable (Stratégie, Rédaction AIDA, Brief Visuel, Contrôle Qualité).
- [ ] **Étape 2.4** : Implémenter les System Prompts officiels des agents dans le code.
- [ ] **Étape 2.5** : Ajouter le mécanisme de reprise automatique (*Retry Pattern*) en cas d'instabilité du réseau.

### 🧪 Grille de Tests Obligatoires (Validation Gate 2)
- [ ] **Test 2.1** : Appel réussi de Gemini Flash avec extraction d'un objet JSON validé par Zod.
- [ ] **Test 2.2** : En cas de réponse invalide ou corrompue, le code intercepte l'erreur proprement sans crasher l'application.
- [ ] **Test 2.3** : Temps de génération mesuré inférieur à 4 secondes pour un brouillon complet.

---

## 📌 PHASE 3 — SYSTÈME DE MÉMOIRE HYBRIDE

### 🎯 Objectif Principal
Donner aux agents la capacité de persister et de consulter les faits de l'entreprise (Mémoire Commune) et leurs règles spécifiques (Mémoires Spécialisées) directement depuis Supabase.

### 🛠️ Outils Gratuits & Dépôts Utiles
- **PostgreSQL JSONB & Index B-Tree** : Stockage ultra-rapide et indexé des contextes à coût zéro.
- **Requêtes relationnelles typées Supabase** : Filtrage par statut (`ACTIVE`, `ARCHIVED`) et niveau de confiance.

### 📋 Étapes d'exécution
- [ ] **Étape 3.1** : Créer le service de lecture et d'écriture de la mémoire (`src/lib/memoryService.ts`).
- [ ] **Étape 3.2** : Injecter l'identité de MASTER DIGITAL STUDIO dans les prompts de Strategist AI.
- [ ] **Étape 3.3** : Injecter les règles d'écriture dans Content AI et les contraintes de style dans Creative AI.
- [ ] **Étape 3.4** : Implémenter la fonction d'archivage (pour désactiver une information obsolète sans supprimer l'historique).

### 🧪 Grille de Tests Obligatoires (Validation Gate 3)
- [ ] **Test 3.1** : L'agent Strategist génère une proposition mentionnant explicitement un service réel du studio issu de la mémoire.
- [ ] **Test 3.2** : L'ajout d'une règle manuelle en base modifie instantanément le comportement de l'agent lors de l'exécution suivante.
- [ ] **Test 3.3** : Une règle passée en statut `ARCHIVED` est immédiatement ignorée par le générateur d'instructions.

---

## 📌 PHASE 4 — MOTEUR DE CRÉATION VISUELLE (0 € SANS CANVA PAYANT)

### 🎯 Objectif Principal
Générer automatiquement des visuels marketing professionnels carrés (1080x1080) en combinant une image de fond IA gratuite et un surtitrage typographique à l'identité de MASTER DIGITAL STUDIO via `@vercel/og`.

### 🛠️ Outils Gratuits & Dépôts Utiles
- **Pollinations.ai / Cloudflare Workers AI** : Génération d'images FLUX sans coût d'abonnement.
- **@vercel/og (Satori)** : Moteur de rendu HTML/CSS vers PNG pour incruster logos, titres et dégradés.
- **Supabase Storage** : Hébergement du fichier image final sur un CDN public gratuit.

### 📋 Étapes d'exécution
- [ ] **Étape 4.1** : Créer le service d'appel d'image IA (`src/lib/imageService.ts`).
- [ ] **Étape 4.2** : Créer la route dynamique de rendu visuel (`src/app/api/og/route.tsx`).
- [ ] **Étape 4.3** : Créer le bucket public `media-assets` dans Supabase Storage.
- [ ] **Étape 4.4** : Écrire la fonction d'enregistrement et d'export du visuel final dans Supabase.

### 🧪 Grille de Tests Obligatoires (Validation Gate 4)
- [ ] **Test 4.1** : Génération réussie d'une image de fond IA via un prompt rédigé par Creative AI.
- [ ] **Test 4.2** : Rendu visuel parfait sur `/api/og` : texte net, contraste respecté, logo et mention du studio bien positionnés.
- [ ] **Test 4.3** : L'image finale est stockée sur Supabase Storage et accessible publiquement via son URL HTTPS.

---

## 📌 PHASE 5 — TABLEAU DE BORD DE VALIDATION (NIVEAU 1 ACTIF)

### 🎯 Objectif Principal
Construire l'interface web de gestion permettant à l'administrateur de relire, éditer, approuver ou refuser les publications générées, avec un contrôle strict de l'autonomie et un Kill Switch d'urgence.

### 🛠️ Outils Gratuits & Dépôts Utiles
- **Tailwind CSS + Server Components Next.js** : Interface sombre moderne, ultra-rapide et responsive.
- **Form Actions & Optimistic UI** : Validation instantanée sans rechargement de page.

### 📋 Étapes d'exécution
- [ ] **Étape 5.1** : Créer le layout principal du Dashboard avec la navigation et l'en-tête de statut.
- [ ] **Étape 5.2** : Implémenter l'indicateur visuel du Niveau d'autonomie (Niveau 1 verrouillé) et l'interrupteur d'arrêt général (Kill Switch).
- [ ] **Étape 5.3** : Créer la page `/dashboard/validations` listant les publications en attente (`PENDING_APPROVAL`).
- [ ] **Étape 5.4** : Ajouter le panneau d'édition en direct du texte, des hashtags et du choix de visuel.
- [ ] **Étape 5.5** : Coder l'action de validation qui bascule le post en `APPROVED` avec une date de calendrier.

### 🧪 Grille de Tests Obligatoires (Validation Gate 5)
- [ ] **Test 5.1** : L'interface s'affiche correctement sur ordinateur et mobile sans déformation.
- [ ] **Test 5.2** : Un clic sur « Approuver » met à jour le statut en base sans erreur.
- [ ] **Test 5.3** : Une correction textuelle tapée par l'humain est sauvegardée et visible immédiatement.
- [ ] **Test 5.4** : L'activation du *Kill Switch* bloque immédiatement toute action de validation sur le serveur.

---

## 📌 PHASE 6 — INTÉGRATION META GRAPH API (PUBLICATION FACEBOOK)

### 🎯 Objectif Principal
Connecter l'application à la Page Facebook officielle de MASTER DIGITAL STUDIO pour poster automatiquement les contenus approuvés à la bonne heure.

### 🛠️ Outils Gratuits & Dépôts Utiles
- **Meta Graph API (v21.0+)** : API officielle gratuite pour la publication sur Page Facebook.
- **Meta for Developers (Mode Développement)** : Accès sans procédure d'approbation publique complexe pour les pages gérées par le développeur.

### 📋 Étapes d'exécution
- [ ] **Étape 6.1** : Créer l'application sur le portail Meta for Developers et relier la Page du studio.
- [ ] **Étape 6.2** : Générer un Page Access Token de longue durée (sans expiration).
- [ ] **Étape 6.3** : Écrire le module de publication d'image avec légende (`src/lib/metaPublisher.ts`).
- [ ] **Étape 6.4** : Implémenter la clé d'idempotence pour interdire formellement les publications en doublon.

### 🧪 Grille de Tests Obligatoires (Validation Gate 6)
- [ ] **Test 6.1** : Vérification de la validité du token Meta via l'outil Access Token Debugger.
- [ ] **Test 6.2** : **Test de tir réel** : Publier avec succès un post test sur la Page Facebook de MASTER DIGITAL STUDIO.
- [ ] **Test 6.3** : Vérifier que le statut passe à `PUBLISHED` en base et que l'ID du post Facebook est enregistré.
- [ ] **Test 6.4** : Tenter délibérément de republier le même post et vérifier que le système bloque l'action (Test anti-doublon).

---

## 📌 PHASE 7 — VEILLE CONCURRENTIELLE & SCRAPING LÉGER

### 🎯 Objectif Principal
Surveiller automatiquement les blogs, pages d'offres et flux RSS des agences concurrentes au Cameroun et à l'international, et synthétiser les opportunités via Gemini sans bloquer le serveur.

### 🛠️ Outils Gratuits & Dépôts Utiles
- **Cheerio (`https://github.com/cheeriojs/cheerio`)** : Parsing HTML ultra-léger sans navigateur lourd.
- **RSS-Parser (`https://github.com/rbren/rss-parser`)** : Collecte standardisée et éthique des flux de veille.

### 📋 Étapes d'exécution
- [ ] **Étape 7.1** : Renseigner les 3 à 5 premiers concurrents cibles dans la table `competitors`.
- [ ] **Étape 7.2** : Développer le service de scraping passif (`src/lib/scrapingService.ts`).
- [ ] **Étape 7.3** : Créer la fonction d'analyse de veille qui filtre le bruit et extrait les offres clés.
- [ ] **Étape 7.4** : Créer la page d'affichage `/dashboard/veille` présentant les opportunités détectées.

### 🧪 Grille de Tests Obligatoires (Validation Gate 7)
- [ ] **Test 7.1** : Récupération réussie des données textuelles d'un site cible en moins de 1,5 seconde.
- [ ] **Test 7.2** : L'agent extrait un rapport d'observation clair en distinguant faits réels et déductions.
- [ ] **Test 7.3** : Aucun blocage d'adresse IP ni plantage de mémoire vive lors de la collecte.

---

## 📌 PHASE 8 — MOTEUR D'AUTO-AMÉLIORATION (SELF-IMPROVEMENT)

### 🎯 Objectif Principal
Permettre au système d'apprendre des corrections manuelles de l'administrateur : analyser les écarts entre les propositions de l'IA et les versions retouchées, puis proposer de nouvelles règles à intégrer en mémoire.

### 🛠️ Outils Gratuits & Dépôts Utiles
- **PostgreSQL Diff Tracker** : Suivi des versions originales vs versions retouchées.
- **Gemini Reasoning Pipeline** : Analyse causale de l'erreur et formulation de règle impérative.

### 📋 Étapes d'exécution
- [ ] **Étape 8.1** : Enregistrer automatiquement le texte original et le texte corrigé dans `human_corrections`.
- [ ] **Étape 8.2** : Développer l'analyseur de Self-Improvement (`src/lib/selfImprovementService.ts`).
- [ ] **Étape 8.3** : Créer l'interface de révision des suggestions d'amélioration.
- [ ] **Étape 8.4** : Coder le bouton d'application directe en mémoire et le bouton d'annulation (*Rollback*).

### 🧪 Grille de Tests Obligatoires (Validation Gate 8)
- [ ] **Test 8.1** : La retouche d'un texte par l'utilisateur déclenche la création d'une proposition d'amélioration structurée.
- [ ] **Test 8.2** : La proposition d'amélioration est validée par l'administrateur et migre dans la table `memories`.
- [ ] **Test 8.3** : Le test de rollback permet de désactiver immédiatement une règle en cas d'effet indésirable.

---

## 📌 PHASE 9 — AUTOMATISATION CRON, NIVEAUX 2 & 3 & DÉPLOIEMENT

### 🎯 Objectif Principal
Rendre le système autonome dans le temps via des tâches planifiées gratuites, tester la matrice d'autonomie (Niveaux 2 et 3) et déployer le projet en production sécurisée sur Vercel.

### 🛠️ Outils Gratuits & Dépôts Utiles
- **Vercel Hobby Plan** : Hébergement mondial gratuit de l'application Next.js avec HTTPS automatique.
- **cron-job.org** : Déclencheur HTTP horaire gratuit avec gestion du fuseau `Africa/Douala`.

### 📋 Étapes d'exécution
- [ ] **Étape 9.1** : Créer la route d'exécution globale `/api/cron/worker` sécurisée par `CRON_SECRET`.
- [ ] **Étape 9.2** : Configurer la tâche périodique sur cron-job.org (appel toutes les heures).
- [ ] **Étape 9.3** : Implémenter le sélecteur de Niveau d'autonomie (1, 2, 3) dans les paramètres du dashboard.
- [ ] **Étape 9.4** : Connecter le dépôt GitHub à Vercel et renseigner les variables d'environnement de production.
- [ ] **Étape 9.5** : Réaliser l'audit de sécurité final et vérifier l'absence de fuite de clés.

### 🧪 Grille de Tests Obligatoires (Validation Gate 9)
- [ ] **Test 9.1** : Un appel non authentifié à la route cron renvoie une erreur HTTP 401.
- [ ] **Test 9.2** : L'appel cron planifié s'exécute avec succès en moins de 15 secondes.
- [ ] **Test 9.3** : Au Niveau 2, un post ayant un score supérieur à 8/10 est planifié automatiquement sans validation manuelle.
- [ ] **Test 9.4** : L'application déployée sur Vercel communique parfaitement avec Supabase et Meta.