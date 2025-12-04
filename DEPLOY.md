# Guide de Déploiement

## 🚀 Déploiement Rapide

### Option 1 : Vercel (Recommandé pour Next.js)

1. **Installer Vercel CLI**
```bash
npm i -g vercel
```

2. **Déployer**
```bash
vercel
```

3. **Configuration automatique**
- Vercel détecte automatiquement Next.js
- Configuration optimale par défaut
- HTTPS automatique

### Option 2 : Netlify

1. **Installer Netlify CLI**
```bash
npm i -g netlify-cli
```

2. **Déployer**
```bash
netlify deploy --prod
```

3. **Configuration**
- Build command: `npm run build`
- Publish directory: `.next`

### Option 3 : Serveur Souverain (Recommandé pour NIRD)

#### Prérequis
- Node.js 18+ installé
- Serveur Linux avec accès SSH
- Domaine configuré (optionnel)

#### Étapes

1. **Cloner le repository**
```bash
git clone <repository-url>
cd defi
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Build de production**
```bash
npm run build
```

4. **Lancer avec PM2 (recommandé)**
```bash
# Installer PM2
npm install -g pm2

# Lancer l'application
pm2 start npm --name "nird-village" -- start

# Sauvegarder la configuration
pm2 save
pm2 startup
```

5. **Configuration Nginx (reverse proxy)**
```nginx
server {
    listen 80;
    server_name votre-domaine.fr;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

6. **HTTPS avec Let's Encrypt**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d votre-domaine.fr
```

## 🔒 Sécurité

### Variables d'Environnement
Créez un fichier `.env.local` (non versionné) :
```env
# Aucune variable sensible nécessaire pour cette version
# Les données sont stockées localement dans le navigateur
```

### Headers de Sécurité
Ajoutez dans `next.config.js` :
```javascript
async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'DENY',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin',
        },
      ],
    },
  ]
}
```

## 📊 Monitoring

### Vercel Analytics
Intégration native avec Vercel (optionnel, respecte la vie privée)

### Monitoring Personnalisé
Pour un monitoring souverain, utilisez :
- **Plausible Analytics** (respectueux de la vie privée)
- **Matomo** (auto-hébergé)

## 🌱 Hébergement Vert

### Recommandations
- **Infomaniak** (Suisse, énergie renouvelable)
- **Scaleway** (France, datacenters verts)
- **OVH** (France, engagement environnemental)

### Vérification
Utilisez [The Green Web Foundation](https://www.thegreenwebfoundation.org/) pour vérifier que votre hébergeur utilise des énergies renouvelables.

## 🔄 Mise à Jour

### Mise à jour automatique
```bash
# Sur le serveur
cd /chemin/vers/defi
git pull
npm install
npm run build
pm2 restart nird-village
```

### Rollback
```bash
git checkout <commit-precedent>
npm install
npm run build
pm2 restart nird-village
```

## 📝 Checklist de Déploiement

- [ ] Code testé localement
- [ ] Build de production réussi
- [ ] Variables d'environnement configurées
- [ ] HTTPS activé
- [ ] Headers de sécurité configurés
- [ ] Monitoring configuré
- [ ] Backup de la base de données (si applicable)
- [ ] Documentation mise à jour
- [ ] Tests de charge effectués
- [ ] Accessibilité vérifiée

## 🆘 Dépannage

### L'application ne démarre pas
```bash
# Vérifier les logs
pm2 logs nird-village

# Vérifier les ports
netstat -tulpn | grep 3000
```

### Erreurs de build
```bash
# Nettoyer le cache
rm -rf .next node_modules
npm install
npm run build
```

### Performance
```bash
# Analyser le bundle
npm run build
# Vérifier la taille dans .next/analyze
```

---

**Pour toute question, consultez le README.md ou ouvrez une issue.**

