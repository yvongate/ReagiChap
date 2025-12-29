# 🔧 Fix: Déployer le monorepo sur Vercel

## ❌ Problème actuel

Vercel essaie d'installer depuis `front_web/` mais le workspace pnpm est à la racine.

```
Error: Command "pnpm install" exited with 1
ERR_INVALID_THIS sur tous les packages
```

---

## ✅ Solution : Déployer depuis la RACINE

### **Option A : Via Vercel Dashboard (Plus simple)**

1. **Supprimer le projet actuel**
   - Va sur https://vercel.com/kouahos-projects/reagichap/settings
   - Scroll en bas → "Delete Project"
   - Confirme la suppression

2. **Re-déployer depuis la racine**
   ```bash
   cd C:\Users\Yvon\Desktop\reagichap  # ← RACINE, pas front_web !
   vercel
   ```

3. **Lors de la configuration :**
   ```
   ? Set up and deploy? Yes
   ? Which scope? kouahos-projects
   ? Link to existing project? No
   ? Project name? reagichap
   ? In which directory is your code? ./           ← IMPORTANT: ./
   ? Override settings? Yes

   Build Command: cd front_web && pnpm run build
   Output Directory: front_web/.next
   Install Command: pnpm install
   ```

---

### **Option B : Via Vercel CLI avec --cwd (Alternative)**

```bash
cd C:\Users\Yvon\Desktop\reagichap  # RACINE

# Supprimer le lien .vercel dans front_web
rm -rf front_web/.vercel

# Déployer depuis la racine
vercel --cwd .
```

Lors de la configuration :
```
? Build Command: cd front_web && pnpm run build
? Output Directory: front_web/.next
? Install Command: pnpm install
```

---

### **Option C : Modifier le projet existant (Dashboard)**

1. Va sur https://vercel.com/kouahos-projects/reagichap/settings

2. **Dans "General" → "Root Directory"**
   - Change de `front_web` à `./` (racine)

3. **Dans "General" → "Build & Development Settings"**
   - Build Command: `cd front_web && pnpm run build`
   - Output Directory: `front_web/.next`
   - Install Command: `pnpm install`

4. **Redéployer :**
   ```bash
   vercel --prod
   ```

---

## 🎯 Configuration finale attendue

**Fichiers à la RACINE du projet :**
```
reagichap/
├── vercel.json                    ← Créé (config monorepo)
├── pnpm-workspace.yaml            ← Existe déjà
├── pnpm-lock.yaml                 ← Existe déjà
├── backend/
├── front_extension/
└── front_web/
    ├── app/
    ├── package.json
    └── NO pnpm-lock.yaml          ← Supprimé
```

**vercel.json (à la racine) :**
```json
{
  "buildCommand": "cd front_web && pnpm run build",
  "outputDirectory": "front_web/.next",
  "installCommand": "pnpm install"
}
```

---

## ✅ Après le déploiement

Tu devrais voir :
```
✓ Detected Project Settings (Monorepo)
✓ Installing dependencies using pnpm...
✓ Building Next.js application in front_web/...
✓ Deployment ready

Production: https://reagichap.vercel.app
```

**URLs disponibles :**
```
https://reagichap.vercel.app          → Homepage
https://reagichap.vercel.app/privacy  → Privacy Policy (pour LinkedIn)
https://reagichap.vercel.app/terms    → Terms of Service
```

---

## 🐛 Si ça ne marche toujours pas

**Dernière option : Exclure front_web du monorepo temporairement**

```bash
# Déplacer front_web hors du monorepo
mv front_web ../front_web_temp

# Déployer front_web seul
cd ../front_web_temp
vercel

# Une fois déployé, le remettre
mv ../front_web_temp ./front_web
```

**Mais cette solution est moins propre**, essaie les 3 premières options d'abord.
