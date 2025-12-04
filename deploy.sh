#!/bin/bash

# Script de déploiement rapide pour NIRD Village Résistant
# Usage: ./deploy.sh

echo "🚀 Déploiement de NIRD Village Résistant"
echo "=========================================="
echo ""

# Vérifier que Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Installez Node.js 18.17.0 ou supérieur."
    exit 1
fi

# Vérifier la version de Node.js
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1,2)
REQUIRED_VERSION="18.17"

if [ "$(printf '%s\n' "$REQUIRED_VERSION" "$NODE_VERSION" | sort -V | head -n1)" != "$REQUIRED_VERSION" ]; then
    echo "⚠️  Node.js version $NODE_VERSION détectée. Version 18.17.0 ou supérieure recommandée."
fi

echo "✅ Node.js $(node -v) détecté"
echo ""

# Vérifier que npm est installé
if ! command -v npm &> /dev/null; then
    echo "❌ npm n'est pas installé."
    exit 1
fi

echo "✅ npm $(npm -v) détecté"
echo ""

# Installer les dépendances si nécessaire
if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances..."
    npm install
    echo ""
fi

# Build du projet
echo "🔨 Construction du projet..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Erreur lors du build. Corrigez les erreurs avant de déployer."
    exit 1
fi

echo ""
echo "✅ Build réussi !"
echo ""

# Vérifier Git
if ! command -v git &> /dev/null; then
    echo "⚠️  Git n'est pas installé. Installez Git pour déployer."
    exit 1
fi

# Vérifier si Git est initialisé
if [ ! -d ".git" ]; then
    echo "📝 Initialisation de Git..."
    git init
    git add .
    git commit -m "Initial commit - Ready for deployment"
    echo ""
fi

echo "📋 Instructions pour déployer :"
echo ""
echo "1. Créez un dépôt sur GitHub :"
echo "   https://github.com/new"
echo ""
echo "2. Poussez votre code :"
echo "   git remote add origin https://github.com/VOTRE-USERNAME/nird-village-resistant.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "3. Déployez sur Vercel :"
echo "   https://vercel.com/new"
echo "   - Connectez votre compte GitHub"
echo "   - Sélectionnez votre dépôt"
echo "   - Cliquez sur 'Deploy'"
echo ""
echo "📖 Consultez QUICK_DEPLOY.md pour plus de détails"
echo ""
echo "✨ Bon déploiement !"

