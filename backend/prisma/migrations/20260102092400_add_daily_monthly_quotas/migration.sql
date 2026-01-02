-- Migration pour ajouter quotas quotidiens et mensuels
-- Plan beta: 10/jour, Plan influencer/pro: 32/jour + 1000/mois

-- Renommer les colonnes existantes en quotidiens
ALTER TABLE "usage" RENAME COLUMN "commentsUsed" TO "dailyCommentsUsed";
ALTER TABLE "usage" RENAME COLUMN "regenerationsUsed" TO "dailyRegenerationsUsed";
ALTER TABLE "usage" RENAME COLUMN "commentsQuota" TO "dailyCommentsQuota";
ALTER TABLE "usage" RENAME COLUMN "regenerationsQuota" TO "dailyRegenerationsQuota";
ALTER TABLE "usage" RENAME COLUMN "lastResetAt" TO "lastDailyResetAt";

-- Ajouter les colonnes pour les quotas mensuels
ALTER TABLE "usage" ADD COLUMN "monthlyCommentsUsed" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "usage" ADD COLUMN "monthlyRegenerationsUsed" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "usage" ADD COLUMN "monthlyCommentsQuota" INTEGER NOT NULL DEFAULT 300;
ALTER TABLE "usage" ADD COLUMN "monthlyRegenerationsQuota" INTEGER NOT NULL DEFAULT 300;
ALTER TABLE "usage" ADD COLUMN "lastMonthlyResetAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- Copier les valeurs quotidiennes dans les mensuelles pour les utilisateurs existants
UPDATE "usage" SET "monthlyCommentsUsed" = "dailyCommentsUsed";
UPDATE "usage" SET "monthlyRegenerationsUsed" = "dailyRegenerationsUsed";
