#!/bin/bash

# Script de déploiement Vercel pour monorepo
# Usage: bash deploy.sh

echo "🚀 Déploiement de Reagichap sur Vercel..."

# Déployer avec les settings pré-configurés
vercel \
  --build-env NEXT_PUBLIC_APP_NAME=Reagichap \
  --yes

echo "✅ Déploiement terminé !"
