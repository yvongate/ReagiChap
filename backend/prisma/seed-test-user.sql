-- ============================================
-- SCRIPT POUR CRÉER UN UTILISATEUR DE TEST
-- ============================================
-- Ce script crée un utilisateur de test avec un quota FREE (10/10)
-- Pour tester le système de quotas dans Reagichap

-- 1. Supprimer l'utilisateur de test s'il existe déjà
DELETE FROM "usage" WHERE "userId" = 'test-user-id';
DELETE FROM "comments" WHERE "userId" = 'test-user-id';
DELETE FROM "users" WHERE "id" = 'test-user-id';

-- 2. Créer l'utilisateur de test
INSERT INTO "users" (
  "id",
  "linkedinId",
  "email",
  "name",
  "picture",
  "plan",
  "createdAt",
  "updatedAt"
) VALUES (
  'test-user-id',
  'linkedin-test-12345',
  'test@reagichap.com',
  'Test User',
  NULL,
  'free', -- Plan FREE: 10 commentaires + 10 régénérations
  NOW(),
  NOW()
);

-- 3. Créer l'usage pour l'utilisateur (quota FREE)
INSERT INTO "usage" (
  "id",
  "userId",
  "commentsUsed",
  "regenerationsUsed",
  "commentsQuota",
  "regenerationsQuota",
  "lastResetAt",
  "createdAt",
  "updatedAt"
) VALUES (
  gen_random_uuid(),
  'test-user-id',
  0,  -- 0 commentaires utilisés
  0,  -- 0 régénérations utilisées
  10, -- Quota FREE: 10 commentaires
  10, -- Quota FREE: 10 régénérations
  NOW(),
  NOW(),
  NOW()
);

-- 4. Vérifier que l'utilisateur a été créé
SELECT
  u.id,
  u.email,
  u.name,
  u.plan,
  ug.commentsUsed,
  ug.commentsQuota,
  ug.regenerationsUsed,
  ug.regenerationsQuota
FROM "users" u
LEFT JOIN "usage" ug ON u.id = ug."userId"
WHERE u.id = 'test-user-id';

-- ============================================
-- COMMANDES POUR TESTER LES QUOTAS
-- ============================================

-- Voir le quota actuel
-- SELECT * FROM "usage" WHERE "userId" = 'test-user-id';

-- Simuler l'utilisation de 5 commentaires
-- UPDATE "usage" SET "commentsUsed" = 5 WHERE "userId" = 'test-user-id';

-- Simuler l'utilisation de 3 régénérations
-- UPDATE "usage" SET "regenerationsUsed" = 3 WHERE "userId" = 'test-user-id';

-- Atteindre le quota de commentaires (tester l'erreur)
-- UPDATE "usage" SET "commentsUsed" = 10 WHERE "userId" = 'test-user-id';

-- Atteindre le quota de régénérations (tester l'erreur)
-- UPDATE "usage" SET "regenerationsUsed" = 10 WHERE "userId" = 'test-user-id';

-- Reset les quotas à 0
-- UPDATE "usage" SET "commentsUsed" = 0, "regenerationsUsed" = 0 WHERE "userId" = 'test-user-id';

-- Passer l'utilisateur en PRO (1000/1000)
-- UPDATE "users" SET "plan" = 'pro' WHERE "id" = 'test-user-id';
-- UPDATE "usage" SET "commentsQuota" = 1000, "regenerationsQuota" = 1000 WHERE "userId" = 'test-user-id';
