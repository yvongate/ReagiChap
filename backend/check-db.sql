-- Script de vérification de la conformité de la base de données
-- À exécuter sur Supabase SQL Editor

-- 1. Vérifier les colonnes de la table "usage"
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_name = 'usage'
ORDER BY ordinal_position;

-- 2. Vérifier les quotas actuels par plan
SELECT
  usr.email,
  usr.plan,
  usr."influencerExpiresAt",
  u."dailyCommentsUsed",
  u."dailyCommentsQuota",
  u."dailyRegenerationsUsed",
  u."dailyRegenerationsQuota",
  u."monthlyCommentsUsed",
  u."monthlyCommentsQuota",
  u."monthlyRegenerationsUsed",
  u."monthlyRegenerationsQuota"
FROM "usage" u
JOIN "users" usr ON u."userId" = usr.id
ORDER BY usr.plan, usr.email;

-- 3. Résumé par plan
SELECT
  usr.plan,
  COUNT(*) as "total_users",
  MIN(u."dailyCommentsQuota") as "min_daily_quota",
  MAX(u."dailyCommentsQuota") as "max_daily_quota",
  MIN(u."monthlyCommentsQuota") as "min_monthly_quota",
  MAX(u."monthlyCommentsQuota") as "max_monthly_quota"
FROM "usage" u
JOIN "users" usr ON u."userId" = usr.id
GROUP BY usr.plan
ORDER BY usr.plan;

-- 4. Vérifier les colonnes de la table "users"
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_name = 'users'
ORDER BY ordinal_position;
