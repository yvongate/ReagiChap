# 🧪 Guide de test du système de quotas Reagichap

## ✅ Ce qui a été implémenté

### **Backend** (ai.controller.ts)
- ✅ Vérification des quotas AVANT génération
- ✅ Erreurs HTTP 403 avec messages clairs
- ✅ Incrémentation séparée de `commentsUsed` et `regenerationsUsed`
- ✅ Retour des infos de quota dans chaque réponse
- ✅ Création automatique de l'usage si inexistant (mode DEV)

### **Frontend** (content.js + background.js)
- ✅ Bouton refresh vert 🔄 pour régénérer
- ✅ Bouton brain orange 🧠 caché quand suggestions affichées
- ✅ Gestion des erreurs de quota avec UI dédiée
- ✅ Passage du flag `isRegeneration` au backend
- ✅ Affichage du message "Passez en PRO"

---

## 📊 Comment les quotas fonctionnent

### **Plan FREE (par défaut)**
```
commentsQuota: 10
regenerationsQuota: 10
```

### **Plan PRO**
```
commentsQuota: 1000
regenerationsQuota: 1000
```

### **Exemple d'utilisation**
```javascript
// User clique 🧠 → commentsUsed: 1/10
// User clique 🔄 → regenerationsUsed: 1/10
// User clique 🔄 → regenerationsUsed: 2/10
// ...
// User clique 🔄 (10ème fois) → regenerationsUsed: 10/10
// User clique 🔄 (11ème fois) → ❌ ERREUR: Quota atteint
```

---

## 🚀 Comment tester

### **1. Créer l'utilisateur de test dans Supabase**

Connecte-toi à ton Supabase Dashboard :
```
https://supabase.com/dashboard/project/qfcpoufvxujuwiorgwcx
```

Va dans **SQL Editor** et exécute le script :
```bash
backend/prisma/seed-test-user.sql
```

Cela crée:
- User ID: `test-user-id`
- Email: `test@reagichap.com`
- Plan: `free` (10/10)

### **2. Redémarrer le backend**

```bash
cd backend
pnpm run start:dev
```

Tu devrais voir dans les logs:
```
✅ Prisma connected to Supabase
🚀 Server running on: http://localhost:3000
```

### **3. Recharger l'extension Chrome**

1. Ouvrir `chrome://extensions/`
2. Cliquer sur le bouton "Recharger" de l'extension Reagichap

### **4. Tester sur LinkedIn**

#### **Test 1: Génération normale**
1. Va sur LinkedIn
2. Clique "Commenter" sous un post
3. Clique sur 🧠 (brain orange)
4. **Résultat attendu**: 3 suggestions s'affichent + bouton 🔄
5. **Logs backend**:
   ```
   🧠 Génération de commentaires demandée
   👤 User ID (temporaire): test-user-id
   📊 Quota commentaires: 1/10
   ✅ Génération réussie - Compteur incrémenté
   ```

#### **Test 2: Régénération**
1. Clique sur 🔄 (refresh vert)
2. **Résultat attendu**: 3 nouvelles suggestions
3. **Logs backend**:
   ```
   🔄 Régénération de commentaires demandée
   👤 User ID (temporaire): test-user-id
   📊 Quota régénération: 1/10
   ✅ Régénération réussie - Compteur incrémenté
   ```

#### **Test 3: Atteindre le quota**

**Dans Supabase SQL Editor, exécute:**
```sql
-- Mettre le quota de régénérations à 10/10
UPDATE "usage" SET "regenerationsUsed" = 10 WHERE "userId" = 'test-user-id';
```

**Ensuite sur LinkedIn:**
1. Clique sur 🔄
2. **Résultat attendu**: Message d'erreur avec:
   ```
   ⛔ Quota de régénérations atteint
   Vous avez utilisé vos 10 régénérations gratuites ce mois-ci.
   💡 Passez au plan PRO pour 1000 régénérations/mois !
   ```

#### **Test 4: Quota commentaires atteint**

**Dans Supabase SQL Editor:**
```sql
-- Reset régénérations et atteindre le quota commentaires
UPDATE "usage"
SET "regenerationsUsed" = 0, "commentsUsed" = 10
WHERE "userId" = 'test-user-id';
```

**Ensuite sur LinkedIn:**
1. Clique sur 🧠
2. **Résultat attendu**: Message d'erreur
   ```
   ⛔ Quota de commentaires atteint
   Vous avez utilisé vos 10 commentaires gratuits ce mois-ci.
   ```

---

## 🔍 Commandes SQL utiles pour tester

### **Voir le quota actuel**
```sql
SELECT
  u.email,
  u.plan,
  ug."commentsUsed",
  ug."commentsQuota",
  ug."regenerationsUsed",
  ug."regenerationsQuota"
FROM "users" u
LEFT JOIN "usage" ug ON u.id = ug."userId"
WHERE u.id = 'test-user-id';
```

### **Simuler 5 commentaires utilisés**
```sql
UPDATE "usage"
SET "commentsUsed" = 5
WHERE "userId" = 'test-user-id';
```

### **Reset tous les quotas à 0**
```sql
UPDATE "usage"
SET "commentsUsed" = 0, "regenerationsUsed" = 0
WHERE "userId" = 'test-user-id';
```

### **Passer l'utilisateur en PRO**
```sql
UPDATE "users" SET "plan" = 'pro' WHERE "id" = 'test-user-id';
UPDATE "usage"
SET "commentsQuota" = 1000, "regenerationsQuota" = 1000
WHERE "userId" = 'test-user-id';
```

---

## 🎯 Ce qui reste à faire (pour plus tard)

### **Authentification LinkedIn OAuth**
- [ ] Implémenter LinkedIn OAuth
- [ ] Récupérer le vrai `userId` depuis le JWT token
- [ ] Remplacer `test-user-id` par le vrai user

### **Reset mensuel automatique**
- [ ] Créer un cron job pour reset les quotas chaque 1er du mois
- [ ] Mettre à jour `lastResetAt`

### **Page de pricing**
- [ ] Créer la page de tarification dans front_web
- [ ] Lien "Passer en PRO" vers la page de pricing
- [ ] Intégration Stripe/PayPal

---

## ❓ Questions fréquentes

**Q: Pourquoi je ne vois pas mon quota dans l'UI ?**
R: Pour l'instant, le quota n'est affiché que dans les logs backend. Tu peux ajouter un badge dans l'UI plus tard (ex: "8/10" à côté du bouton brain).

**Q: Comment changer le quota de test ?**
R: Dans Supabase SQL Editor:
```sql
UPDATE "usage"
SET "commentsQuota" = 50, "regenerationsQuota" = 50
WHERE "userId" = 'test-user-id';
```

**Q: Que se passe-t-il si je n'ai pas créé l'utilisateur de test ?**
R: Le backend retourne une erreur 401:
```
Utilisateur non trouvé. Créez d'abord un utilisateur dans la BDD.
```

---

## 📝 Logs à surveiller

**Backend (terminal):**
```
🧠 Génération de commentaires demandée
👤 User ID (temporaire): test-user-id
📊 Quota commentaires: 1/10
✅ Génération réussie - Compteur incrémenté
```

**Frontend (console F12):**
```
🔄 Régénération des suggestions...
📥 Réponse reçue du background script
✅ Suggestions reçues: Array(3)
📊 Quota actuel: {commentsUsed: 1, commentsQuota: 10, ...}
```

**En cas d'erreur de quota:**
```
⛔ Quota atteint: {message: "Quota de régénérations atteint", type: "REGENERATION_QUOTA_EXCEEDED", ...}
```

---

Voilà! Le système de quotas est complètement opérationnel. Quand tu auras implémenté LinkedIn OAuth, il suffira de remplacer `test-user-id` par le vrai user ID extrait du JWT token.
