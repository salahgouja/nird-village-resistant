# 🚀 Démarrage Rapide

## Installation en 3 étapes

### 1. Installer les dépendances
```bash
npm install
```

### 2. Lancer en développement
```bash
npm run dev
```

### 3. Ouvrir dans le navigateur
```
http://localhost:3000
```

## 📦 Structure du Projet

```
defi/
├── app/                    # Pages Next.js (App Router)
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   └── globals.css        # Styles globaux
├── components/            # Composants React
│   ├── Hero.tsx          # Section héro
│   ├── Journey.tsx       # Parcours interactif
│   ├── ImpactCalculator.tsx  # Calculateur d'impact
│   ├── CommunityContributions.tsx  # Contributions
│   ├── RSEDesign.tsx     # Section RSE
│   └── Navigation.tsx    # Navigation
├── package.json          # Dépendances
├── tsconfig.json         # Configuration TypeScript
├── tailwind.config.js    # Configuration Tailwind
└── README.md            # Documentation principale
```

## 🎯 Fonctionnalités Principales

### ✅ Parcours Interactif
- 5 étapes vers l'autonomie numérique
- Navigation fluide avec animations
- Visualisation des défis et solutions

### ✅ Calculateur d'Impact
- Simulation personnalisée
- Calcul des économies
- Réduction d'empreinte carbone

### ✅ Communauté
- Partage d'expériences
- Système de contributions
- Tags et catégorisation

### ✅ RSE by Design
- Documentation complète
- Transparence totale
- Principes éthiques intégrés

## 🔧 Commandes Disponibles

```bash
# Développement
npm run dev          # Serveur de développement

# Production
npm run build        # Build de production
npm start            # Lancer en production

# Qualité
npm run lint         # Vérifier le code
```

## 🌐 Déploiement

### Vercel (Recommandé)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod
```

Voir [DEPLOY.md](./DEPLOY.md) pour plus de détails.

## 📚 Documentation

- **README.md** : Documentation principale
- **RSE-BY-DESIGN.md** : Principes RSE
- **STRATEGIE-VICTOIRE.md** : Guide pour gagner
- **CONTRIBUTING.md** : Guide de contribution
- **DEPLOY.md** : Guide de déploiement

## 🐛 Problèmes Courants

### Erreur de dépendances
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port déjà utilisé
```bash
# Changer le port dans package.json ou
PORT=3001 npm run dev
```

### Erreurs TypeScript
```bash
npm run build  # Vérifier les erreurs
```

## ✅ Checklist de Démarrage

- [ ] Node.js 18.17.0+ installé (vérifier avec `node --version`)
- [ ] npm 9.0.0+ installé (vérifier avec `npm --version`)
- [ ] Dépendances installées (`npm install`)
- [ ] Application lancée (`npm run dev`)
- [ ] Accessible sur http://localhost:3000
- [ ] Toutes les fonctionnalités testées

## 🎓 Prochaines Étapes

1. **Explorer l'application** : Naviguez dans toutes les sections
2. **Tester les fonctionnalités** : Parcours, calculateur, contributions
3. **Personnaliser** : Adaptez le contenu si nécessaire
4. **Déployer** : Mettez en ligne pour la Nuit de l'Info
5. **Présenter** : Suivez STRATEGIE-VICTOIRE.md

---

**Prêt à gagner le défi ! 🏆**

