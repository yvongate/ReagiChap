-- Script de correction des quotas après migration
-- À exécuter manuellement sur Supabase

-- 1. Corriger les quotas pour les utilisateurs BETA
UPDATE "usage" u
SET
  "dailyCommentsQuota" = 10,
  "dailyRegenerationsQuota" = 10,
  "monthlyCommentsQuota" = 300,
  "monthlyRegenerationsQuota" = 300
FROM "users" usr
WHERE u."userId" = usr.id
  AND usr.plan = 'beta';

-- 2. Corriger les quotas pour les utilisateurs INFLUENCER
UPDATE "usage" u
SET
  "dailyCommentsQuota" = 32,
  "dailyRegenerationsQuota" = 32,
  "monthlyCommentsQuota" = 1000,
  "monthlyRegenerationsQuota" = 1000
FROM "users" usr
WHERE u."userId" = usr.id
  AND usr.plan = 'influencer';

-- 3. Corriger les quotas pour les utilisateurs PRO
UPDATE "usage" u
SET
  "dailyCommentsQuota" = 32,
  "dailyRegenerationsQuota" = 32,
  "monthlyCommentsQuota" = 1000,
  "monthlyRegenerationsQuota" = 1000
FROM "users" usr
WHERE u."userId" = usr.id
  AND usr.plan = 'pro';

-- 4. Vérification: afficher les quotas par plan
SELECT
  usr.plan,
  COUNT(*) as "nombre_utilisateurs",
  MAX(u."dailyCommentsQuota") as "daily_quota",
  MAX(u."monthlyCommentsQuota") as "monthly_quota"
FROM "usage" u
JOIN "users" usr ON u."userId" = usr.id
GROUP BY usr.plan
ORDER BY usr.plan;
