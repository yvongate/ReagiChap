# 🚀 Déployer Reagichap sur Vercel

## ✅ Prérequis

Le projet est **prêt à être déployé** ! Le build passe sans erreurs.

## 📦 Déploiement

### **Option 1 : Via CLI (Recommandé)**

```bash
# 1. Installer Vercel CLI
npm i -g vercel

# 2. Se connecter (si pas déjà fait)
vercel login

# 3. Déployer
cd front_web
vercel

# Suivre les instructions :
# ? Set up and deploy? Yes
# ? Which scope? [Ton compte]
# ? Link to existing project? No
# ? Project name? reagichap
# ? In which directory is your code? ./
# ? Override settings? No
```

### **Option 2 : Via GitHub (Alternative)**

1. Push le code sur GitHub
2. Va sur https://vercel.com/new
3. Import le repository
4. Vercel détecte automatiquement Next.js
5. Clique "Deploy"

---

## 🌐 URLs après déploiement

```
Preview: https://reagichap-abc123.vercel.app
Production: https://reagichap.vercel.app (après configuration du domaine)
```

### **Pages disponibles:**
- `/` - Homepage
- `/privacy` - Politique de confidentialité
- `/terms` - Conditions d'utilisation

---

## 🔧 Configuration LinkedIn OAuth

Une fois déployé, utilise ces URLs dans ton app LinkedIn :

```
Privacy Policy URL: https://reagichap.vercel.app/privacy
Terms of Service URL: https://reagichap.vercel.app/terms
Authorized Redirect URL: https://reagichap.vercel.app/auth/linkedin/callback
```

---

## 🔄 Redéploiement automatique

Chaque fois que tu push sur `main`, Vercel redéploie automatiquement.

```bash
git add .
git commit -m "Update landing page"
git push origin main
# → Vercel rebuild automatiquement !
```

---

## 🎯 Variables d'environnement (plus tard)

Quand tu ajouteras des API keys :

1. Va dans Vercel Dashboard → Project Settings → Environment Variables
2. Ajoute tes variables :
   ```
   NEXT_PUBLIC_BACKEND_URL=https://api.reagichap.com
   ```

---

## ✅ Checklist post-déploiement

- [ ] Vérifier que https://reagichap.vercel.app fonctionne
- [ ] Vérifier https://reagichap.vercel.app/privacy
- [ ] Vérifier https://reagichap.vercel.app/terms
- [ ] Mettre à jour l'app LinkedIn avec les nouvelles URLs
- [ ] (Optionnel) Configurer un domaine personnalisé (reagichap.com)

---

## 🐛 Troubleshooting

**Build failed ?**
```bash
# Tester le build en local d'abord
pnpm run build

# Si ça marche en local mais pas sur Vercel :
# Vérifier les logs dans Vercel Dashboard
```

**Warning lockfiles multiples ?**
```bash
# Supprimer le lockfile en double
rm pnpm-lock.yaml

# Rebuild
pnpm run build
```
