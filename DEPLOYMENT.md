# 🚀 Guide de Déploiement

Ce guide vous explique comment héberger l'application **Le Village Numérique Résistant** en ligne.

## 📋 Prérequis

1. ✅ Le projet doit compiler sans erreurs (`npm run build`)
2. ✅ Un compte GitHub (pour versionner le code)
3. ✅ Un compte sur la plateforme d'hébergement choisie

---

## 🌟 Option 1 : Vercel (Recommandé - Gratuit)

**Vercel** est la plateforme idéale pour Next.js car elle est créée par les mêmes développeurs.

### Avantages
- ✅ Gratuit pour les projets open source
- ✅ Déploiement automatique depuis GitHub
- ✅ CDN global (rapide partout dans le monde)
- ✅ SSL/HTTPS automatique
- ✅ Support Next.js natif
- ✅ Prévisualisation des pull requests
- ✅ Hébergement vert (énergies renouvelables)

### Étapes de déploiement

#### 1. Préparer le code sur GitHub

```bash
# Initialiser Git si ce n'est pas déjà fait
git init

# Ajouter tous les fichiers
git add .

# Créer le premier commit
git commit -m "Initial commit - NIRD Village Résistant"

# Créer un dépôt sur GitHub (via github.com)
# Puis connecter votre dépôt local
git remote add origin https://github.com/VOTRE-USERNAME/nird-village-resistant.git
git branch -M main
git push -u origin main
```

#### 2. Déployer sur Vercel

1. **Créer un compte** : Allez sur [vercel.com](https://vercel.com) et créez un compte (gratuit)

2. **Importer le projet** :
   - Cliquez sur "Add New Project"
   - Sélectionnez votre dépôt GitHub
   - Vercel détectera automatiquement Next.js

3. **Configuration** :
   - **Framework Preset** : Next.js (détecté automatiquement)
   - **Root Directory** : `./` (par défaut)
   - **Build Command** : `npm run build` (par défaut)
   - **Output Directory** : `.next` (par défaut)
   - **Install Command** : `npm install` (par défaut)

4. **Variables d'environnement** (si nécessaire) :
   - Aucune variable requise pour ce projet

5. **Déployer** :
   - Cliquez sur "Deploy"
   - Attendez 2-3 minutes
   - Votre site sera en ligne ! 🎉

#### 3. URL de votre site

Après le déploiement, vous obtiendrez une URL comme :
- `https://nird-village-resistant.vercel.app`
- Vous pouvez aussi configurer un nom de domaine personnalisé

#### 4. Déploiements automatiques

- Chaque push sur `main` déclenche un nouveau déploiement
- Les pull requests créent des prévisualisations automatiques

---

## 🌐 Option 2 : Netlify (Gratuit)

**Netlify** est une excellente alternative, également gratuite.

### Étapes

1. **Créer un compte** : [netlify.com](https://netlify.com)

2. **Importer depuis GitHub** :
   - "Add new site" → "Import an existing project"
   - Connectez votre dépôt GitHub

3. **Configuration** :
   - **Build command** : `npm run build`
   - **Publish directory** : `.next`
   - **Node version** : `18.17.0` (dans les variables d'environnement)

4. **Déployer** : Cliquez sur "Deploy site"

---

## 🐳 Option 3 : Docker (Hébergement souverain)

Pour un hébergement sur votre propre serveur (conforme à la démarche NIRD).

### Créer un Dockerfile

Créez un fichier `Dockerfile` à la racine :

```dockerfile
FROM node:18.17.0-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### Déployer avec Docker

```bash
# Construire l'image
docker build -t nird-village-resistant .

# Lancer le conteneur
docker run -p 3000:3000 nird-village-resistant
```

---

## 🔧 Option 4 : Railway (Gratuit avec limitations)

1. Créer un compte : [railway.app](https://railway.app)
2. "New Project" → "Deploy from GitHub repo"
3. Sélectionner votre dépôt
4. Railway détectera automatiquement Next.js et déploiera

---

## ✅ Vérification après déploiement

Après le déploiement, vérifiez que :

1. ✅ Le site est accessible via HTTPS
2. ✅ Toutes les pages se chargent correctement
3. ✅ Le mode sombre fonctionne
4. ✅ Les animations fonctionnent
5. ✅ Le calculateur d'impact fonctionne
6. ✅ La vérification Green Web fonctionne

---

## 🔄 Mise à jour du site

Pour mettre à jour le site après des modifications :

```bash
# Faire vos modifications
git add .
git commit -m "Description des modifications"
git push origin main
```

Le site sera automatiquement mis à jour sur Vercel/Netlify (déploiement automatique).

---

## 📝 Configuration recommandée pour Vercel

Créez un fichier `vercel.json` à la racine (déjà présent) :

```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "regions": ["cdg1"]
}
```

---

## 🌍 Domaines personnalisés

### Sur Vercel :
1. Allez dans "Settings" → "Domains"
2. Ajoutez votre domaine
3. Suivez les instructions DNS

### Sur Netlify :
1. "Domain settings" → "Add custom domain"
2. Configurez les DNS selon les instructions

---

## 🆘 Dépannage

### Erreur de build
- Vérifiez que `npm run build` fonctionne localement
- Consultez les logs de déploiement

### Variables d'environnement manquantes
- Configurez-les dans les paramètres du projet

### Problème de performance
- Vérifiez que le build de production est optimisé
- Utilisez le CDN de la plateforme

---

## 📊 Comparaison des plateformes

| Plateforme | Gratuit | CDN | SSL | Déploiement auto | Recommandé |
|------------|---------|-----|-----|------------------|-------------|
| **Vercel** | ✅ Oui | ✅ Oui | ✅ Oui | ✅ Oui | ⭐⭐⭐⭐⭐ |
| **Netlify** | ✅ Oui | ✅ Oui | ✅ Oui | ✅ Oui | ⭐⭐⭐⭐ |
| **Railway** | ⚠️ Limité | ❌ Non | ✅ Oui | ✅ Oui | ⭐⭐⭐ |
| **Docker** | ✅ Oui | ❌ Non | ⚠️ Manuel | ❌ Non | ⭐⭐⭐ |

---

## 🎯 Recommandation finale

**Pour ce projet, nous recommandons Vercel** car :
- ✅ Optimisé pour Next.js
- ✅ Hébergement vert (énergies renouvelables)
- ✅ Gratuit et illimité pour les projets open source
- ✅ Déploiement en 2 minutes
- ✅ Performance optimale

---

**Besoin d'aide ?** Consultez la documentation officielle :
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

