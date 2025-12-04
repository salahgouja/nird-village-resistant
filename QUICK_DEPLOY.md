# ⚡ Déploiement Rapide - Guide Express

## 🚀 Déployer en 5 minutes avec Vercel

### Étape 1 : Préparer le code (2 min)

```bash
# Vérifier que le build fonctionne
npm run build

# Si tout est OK, initialiser Git (si pas déjà fait)
git init
git add .
git commit -m "Ready for deployment"
```

### Étape 2 : Créer un dépôt GitHub (1 min)

1. Allez sur [github.com](https://github.com)
2. Créez un nouveau dépôt (bouton "+" en haut à droite)
3. Nommez-le : `nird-village-resistant`
4. **Ne cochez PAS** "Initialize with README"
5. Cliquez sur "Create repository"

### Étape 3 : Pousser le code (1 min)

```bash
# Remplacez VOTRE-USERNAME par votre nom d'utilisateur GitHub
git remote add origin https://github.com/VOTRE-USERNAME/nird-village-resistant.git
git branch -M main
git push -u origin main
```

### Étape 4 : Déployer sur Vercel (1 min)

1. Allez sur [vercel.com](https://vercel.com)
2. Cliquez sur **"Sign Up"** (ou "Log In" si vous avez déjà un compte)
3. Connectez-vous avec **GitHub**
4. Cliquez sur **"Add New Project"**
5. Sélectionnez votre dépôt `nird-village-resistant`
6. Vercel détectera automatiquement Next.js
7. Cliquez sur **"Deploy"**
8. Attendez 2-3 minutes ⏳

### ✅ C'est fait !

Votre site sera accessible sur une URL comme :
**`https://nird-village-resistant.vercel.app`**

---

## 🎯 Alternative : Netlify

1. Allez sur [netlify.com](https://netlify.com)
2. "Add new site" → "Import an existing project"
3. Connectez GitHub et sélectionnez votre dépôt
4. Build command : `npm run build`
5. Publish directory : `.next`
6. Cliquez sur "Deploy"

---

## 📝 Notes importantes

- ✅ Le déploiement est **automatique** : chaque push sur GitHub met à jour le site
- ✅ **HTTPS/SSL** est inclus automatiquement
- ✅ **CDN global** pour une performance optimale
- ✅ **Gratuit** pour les projets open source

---

## 🔧 Si vous rencontrez des problèmes

### Erreur de build
```bash
# Vérifiez localement
npm run build
```

### Variables d'environnement
Aucune variable nécessaire pour ce projet.

### Port déjà utilisé
Le déploiement en ligne n'a pas ce problème.

---

**Besoin d'aide ?** Consultez `DEPLOYMENT.md` pour plus de détails.

